package panel

// uiapi_detail_errors.go — shared error mapping for UI detail reads
// (agent/topology/tunnel): a genuine miss is E-NOTFOUND (404), any
// other store failure is E-STORE with the UI envelope and a non-200
// status, so a broken store never masquerades as "not found".

import (
	"errors"
	"net/http"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func uiDetailGetErr(w http.ResponseWriter, r *http.Request, err error, details map[string]any) {
	if errors.Is(err, store.ErrNotFound) {
		uiErrWrite(w, r, "E-NOTFOUND", details, "")
		return
	}
	uiErrWrite(w, r, "E-STORE", details, err.Error())
}
