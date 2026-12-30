package panel

// uiapi_pagination.go — opt-in pagination/filter contract for the UI
// agent/topology/tunnel list reads (TW-BACKEND1-44).
//
// Audit finding on dev: the three list handlers ignored every query
// parameter, so ?limit=, ?offset= and filter parameters such as
// ?status= were silently dropped and the full unbounded list came back
// with 200 — a client asking for one page or one status could not tell
// its request had not been applied. The contract doc
// (docs/agents-topologies-tunnels-api-contract.md §6.8) already
// proposed additive list pagination/filters; this implements that
// proposal on the UI surface only:
//
//   - No parameters: unchanged response (full list, same envelope), so
//     existing clients keep working.
//   - ?limit=1..1000 and/or ?offset>=0: that slice of the (filtered)
//     list, plus total/limit/offset in the envelope. offset without
//     limit caps at uiListMaxLimit rows.
//   - One exact-match filter per list (agents ?status=online|offline,
//     topologies ?enabled=true|false, tunnels ?topology_id=<id>):
//     filtered rows plus total in the envelope.
//   - Any malformed, repeated or out-of-range parameter is a 400
//     E-VALIDATION in the UI error envelope, never silently ignored.

import (
	"net/http"
	"strconv"
	"strings"
)

// uiListMaxLimit caps one page; a larger explicit limit is rejected
// rather than silently clamped, so the client learns the real cap.
const uiListMaxLimit = 1000

type uiListQuery struct {
	limit  int
	offset int
	paged  bool
}

// parseUIListQuery reads limit/offset. The second result names the
// offending parameter when parsing fails.
func parseUIListQuery(r *http.Request) (uiListQuery, string) {
	q := r.URL.Query()
	out := uiListQuery{limit: uiListMaxLimit}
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
			if n < 1 || n > uiListMaxLimit {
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
	return out, ""
}

// uiListFilter reads one single-valued filter parameter. ok is false
// when the parameter is repeated (ambiguous), which callers reject.
func uiListFilter(r *http.Request, name string) (value string, present, ok bool) {
	vals, present := r.URL.Query()[name]
	if !present {
		return "", false, true
	}
	if len(vals) != 1 {
		return "", true, false
	}
	return strings.TrimSpace(vals[0]), true, true
}

// uiListBadParam rejects a malformed pagination/filter parameter with
// the UI validation envelope instead of ignoring it.
func uiListBadParam(w http.ResponseWriter, r *http.Request, param string) {
	uiErrWrite(w, r, "E-VALIDATION", map[string]any{"field": param},
		"invalid "+param+" query parameter")
}

// uiListPage slices items to the requested page and reports the
// pre-pagination total. Unpaged queries return items unchanged. The
// page is never nil, so an out-of-range offset still encodes as [].
func uiListPage[T any](items []T, q uiListQuery) ([]T, int) {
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

// uiListMeta adds total (and limit/offset when paged) to a list
// response only when the client asked for pagination or a filter, so
// the parameter-free response stays byte-compatible in shape.
func uiListMeta(resp map[string]any, q uiListQuery, total int, filtered bool) {
	if !q.paged && !filtered {
		return
	}
	resp["total"] = total
	if q.paged {
		resp["limit"] = q.limit
		resp["offset"] = q.offset
	}
}
