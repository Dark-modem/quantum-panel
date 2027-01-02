package panel

// meshapi_pagination.go — opt-in pagination/filter/sort contract for
// the mesh agent/topology list reads (TW-BACKEND1-136).
//
// Audit on fresh dev (9d980da): the UI list twins already have this
// contract in open PR #865 (limit/offset, one exact-match filter,
// cap 1000, over-cap rejected), but the mesh twins
// (GET /api/mesh/agents, GET /api/mesh/topologies) ignored every
// query parameter: ?limit=, ?offset=, ?status=/?enabled= and ?sort=
// were silently dropped and the full unbounded list came back with
// 200, so a client asking for one page, one status or one order
// could not tell its request had not been applied. There is no
// standalone mesh tunnels list (tunnels ride the topology detail,
// ordered by tunnel_key in the store), so the tunnels list surface
// is the UI one covered by #865.
//
// Contract (additive, mirroring #865 so both surfaces agree):
//   - No parameters: unchanged response (full list, same envelope,
//     store order: agents/topologies by id), so existing clients
//     and the official screenshots keep the exact default view.
//   - ?limit=1..1000 and/or ?offset>=0: that slice of the
//     (filtered, sorted) list, plus total/limit/offset in the
//     envelope. offset without limit defaults to the 1000-row cap.
//   - One exact-match filter per list (agents ?status=online|offline
//     on the stored status the row itself carries, topologies
//     ?enabled=true|false): filtered rows plus total.
//   - ?sort=id|name|-id|-name: deterministic order with id as the
//     tie-break, so pages cannot overlap or skip rows between calls
//     while the underlying set is unchanged.
//   - Any malformed, repeated or out-of-range parameter (including
//     limit above the cap) is 400 E-IN-06, never silently ignored
//     or clamped.

import (
	"net/http"
	"strconv"
	"strings"
)

// meshListMaxLimit caps one page; a larger explicit limit is
// rejected rather than silently clamped, so the client learns the
// real cap. Same value as the UI list cap in PR #865.
const meshListMaxLimit = 1000

type meshListQuery struct {
	limit  int
	offset int
	paged  bool
	sort   string
}

// parseMeshListQuery reads limit/offset/sort. The second result
// names the offending parameter when parsing fails.
func parseMeshListQuery(r *http.Request) (meshListQuery, string) {
	q := r.URL.Query()
	out := meshListQuery{limit: meshListMaxLimit, sort: "id"}
	for _, name := range []string{"limit", "offset"} {
		vals, present := q[name]
		if !present {
			continue
		}
		if len(vals) != 1 {
			return out, name
		}
		n, err := strconv.Atoi(strings.TrimSpace(vals[0]))
		if err != nil {
			return out, name
		}
		out.paged = true
		if name == "limit" {
			if n < 1 || n > meshListMaxLimit {
				return out, name
			}
			out.limit = n
		} else {
			if n < 0 {
				return out, name
			}
			out.offset = n
		}
	}
	if vals, present := q["sort"]; present {
		if len(vals) != 1 {
			return out, "sort"
		}
		switch v := strings.TrimSpace(vals[0]); v {
		case "id", "name", "-id", "-name":
			out.sort = v
		default:
			return out, "sort"
		}
	}
	return out, ""
}

// meshListFilter reads one single-valued filter parameter. ok is
// false when the parameter is repeated (ambiguous), which callers
// reject.
func meshListFilter(r *http.Request, name string) (value string, present, ok bool) {
	vals, present := r.URL.Query()[name]
	if !present {
		return "", false, true
	}
	if len(vals) != 1 {
		return "", true, false
	}
	return strings.TrimSpace(vals[0]), true, true
}

// meshListBadParam rejects a malformed pagination/filter/sort
// parameter with the mesh validation error instead of ignoring it.
func meshListBadParam(w http.ResponseWriter, r *http.Request, param string) {
	writeAPIError(w, r, "E-IN-06", "invalid "+param+" query parameter")
}

// meshListPage slices items to the requested page and reports the
// pre-pagination total. Unpaged queries return items unchanged. The
// page is never nil, so an out-of-range offset still encodes as [].
func meshListPage[T any](items []T, q meshListQuery) ([]T, int) {
	total := len(items)
	if !q.paged {
		return items, total
	}
	if q.offset >= total {
		return []T{}, total
	}
	end := q.offset + q.limit
	if end > total {
		end = total
	}
	page := make([]T, 0, end-q.offset)
	return append(page, items[q.offset:end]...), total
}

// meshListMeta adds total (and limit/offset when paged) to a list
// response only when the client asked for pagination or a filter,
// so the parameter-free response stays byte-compatible in shape.
func meshListMeta(resp map[string]any, q meshListQuery, total int, filtered bool) {
	if !q.paged && !filtered {
		return
	}
	resp["total"] = total
	if q.paged {
		resp["limit"] = q.limit
		resp["offset"] = q.offset
	}
}
