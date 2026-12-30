package panel

// uiapi_topologies_list.go — GET /api/ui/topologies for the dashboard
// skeleton (phase 1). Same payload as the mesh topology list (rows with
// tunnel_count), but errors use the UI envelope like the other /api/ui
// list reads (agents, tunnels): empty is 200 + [] (never null, never
// fabricated rows) and a store failure is E-STORE with a non-200 status,
// so error can never be mistaken for empty. The /api/mesh twin keeps its
// mesh-shaped errors unchanged.

import (
	"net/http"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func handleUITopologiesList(w http.ResponseWriter, r *http.Request) {
	page, bad := parseUIListQuery(r)
	if bad != "" {
		uiListBadParam(w, r, bad)
		return
	}
	enabledFilter, filtered, okFilter := uiListFilter(r, "enabled")
	if filtered && (!okFilter || (enabledFilter != "true" && enabledFilter != "false")) {
		uiListBadParam(w, r, "enabled")
		return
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
	type topoListView struct {
		store.Topology
		TunnelCount int `json:"tunnel_count"`
	}
	views := make([]topoListView, 0, len(topos))
	for _, tp := range topos {
		if filtered && tp.Enabled != (enabledFilter == "true") {
			continue
		}
		tunnels, err := h.ListTunnels(tp.ID)
		if err != nil {
			uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list tunnels"}, err.Error())
			return
		}
		views = append(views, topoListView{Topology: tp, TunnelCount: len(tunnels)})
	}
	rows, total := uiListPage(views, page)
	resp := map[string]any{"topologies": nonNil(rows)}
	uiListMeta(resp, page, total, filtered)
	writeJSON(w, resp)
}
