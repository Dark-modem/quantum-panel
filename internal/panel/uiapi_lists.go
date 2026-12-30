package panel

// uiapi_lists.go — dashboard-skeleton tunnel list read (phase 1).
// The UI surface already lists topologies (uifold alias to the mesh
// list) and agents, but tunnels had DETAIL only, so a dashboard
// skeleton had no honest way to render the tunnels empty state: it
// either showed fabricated rows or treated a missing endpoint as
// "no data". This read closes that gap:
//
//	GET /api/ui/tunnels     -> {"tunnels": [row, ...]}
//
// Contract for the skeleton's three states:
//   - empty:   200 with an empty JSON array ([]), never null;
//   - loading: client-side only — the server answers in one response,
//     there is no partial/streaming payload to wait on;
//   - error:   the shared UI error envelope (uiErrWrite, E-STORE) with
//     a non-200 status, so "failed to load" can never be mistaken for
//     "nothing exists yet".
//
// Rows are built from the real mesh store only; no placeholder or
// sample data is ever synthesised. Tunnel rows reuse uiTunnelRow, the
// same builder as the topology detail, so list and detail cannot
// drift apart.

import (
	"net/http"
	"strconv"
)

// handleUITunnelsList serves GET /api/ui/tunnels: every tunnel across
// all topologies as the shared uiTunnelRow shape, plus a topology
// reference so the skeleton can group or deep-link without a second
// request per row.
func handleUITunnelsList(w http.ResponseWriter, r *http.Request) {
	page, bad := parseUIListQuery(r)
	if bad != "" {
		uiListBadParam(w, r, bad)
		return
	}
	topoFilter, filtered, okFilter := uiListFilter(r, "topology_id")
	var topoID int64
	if filtered {
		id, err := strconv.ParseInt(topoFilter, 10, 64)
		if !okFilter || err != nil || id < 1 {
			uiListBadParam(w, r, "topology_id")
			return
		}
		topoID = id
	}
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	topos, err := h.ListTopologies()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list topologies"}, err.Error())
		return
	}
	now := timeNowUnix()
	verdicts := uiVerdictsFn()
	lat := uiLatencyMap()
	out := []map[string]any{}
	for _, topo := range topos {
		if filtered && topo.ID != topoID {
			continue
		}
		tunnels := mustListTunnels(h.Store, topo.ID)
		pcts := h.uiResolvedPercents(topo.ID, tunnels, verdicts)
		for _, t := range tunnels {
			row := h.uiTunnelRow(h.Store, topo, t, verdicts, now, pcts, lat)
			row["topology"] = map[string]any{"id": topo.ID, "name": topo.Name}
			out = append(out, row)
		}
	}
	rows, total := uiListPage(out, page)
	resp := map[string]any{"tunnels": rows}
	uiListMeta(resp, page, total, filtered)
	writeJSON(w, resp)
}
