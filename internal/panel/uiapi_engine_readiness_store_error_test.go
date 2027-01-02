package panel

// uiapi_engine_readiness_store_error_test.go — the readiness gate is
// fail-closed: a store failure answers E-STORE, never "ready" and
// never a misleading no-artifact refusal.

import (
	"net/http/httptest"
	"testing"
)

func TestUIEngineReadinessStoreErrorFailClosed(t *testing.T) {
	_ = uiServer(t)
	s := meshStoreMust(t)
	iranServer, _, _, _ := uiSeedWorld(t, s)

	if _, err := s.DB().Exec("DROP TABLE engine_artifacts"); err != nil {
		t.Fatal(err)
	}

	rec := httptest.NewRecorder()
	req := httptest.NewRequest("POST", "/api/ui/tunnels", nil)
	if code := uiEngineReadiness(rec, req, s, iranServer, "chisel", "local"); code != "E-STORE" {
		t.Fatalf("writing gate must fail closed with E-STORE, got %q", code)
	}
	if code, _ := uiEngineReadinessCheck(s, iranServer, "chisel"); code != "E-STORE" {
		t.Fatalf("non-writing gate must fail closed with E-STORE, got %q", code)
	}
}
