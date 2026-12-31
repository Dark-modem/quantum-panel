package panel

// mesh_balancing_validation_test.go — TW-BACKEND1-40 input-validation audit:
// topology health_check/failover are protocol-shaped policy the compiler
// copies into DesiredV2 for agents, so the write boundary must reject
// non-object, oversized, unknown-field and out-of-range values instead of
// storing them verbatim (a stored scalar silently fell back to defaults
// behind an ok response; an out-of-range object replaced the defaults
// with an invalid policy). A rejected PATCH must not apply enabled either.

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func patchTopology(t *testing.T, id int64, body string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodPatch, "/api/mesh/topologies/1", strings.NewReader(body))
	req.SetPathValue("id", "1")
	_ = id
	rec := httptest.NewRecorder()
	handleMeshTopoPatch(rec, req)
	return rec
}

func TestMeshTopoPatchRejectsInvalidBalancing(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	id, err := s.UpsertTopology(store.Topology{Name: "bal-topo", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	if id != 1 {
		t.Fatalf("fixture topology id = %d, want 1", id)
	}
	bad := []string{
		`{"health_check":"junk"}`,
		`{"health_check":123}`,
		`{"health_check":null}`,
		`{"health_check":{}}`,
		`{"health_check":{"interval_s":-5}}`,
		`{"health_check":{"interval_s":0}}`,
		`{"health_check":{"timeout_ms":99999999}}`,
		`{"health_check":{"probe":"carrier-pigeon"}}`,
		`{"health_check":{"consecutive_down":0}}`,
		`{"health_check":{"interval_s":10,"bogus":1}}`,
		`{"failover":[1,2]}`,
		`{"failover":{"max_loss_pct":101}}`,
		`{"failover":{"max_loss_pct":-1}}`,
		`{"failover":{"switch_back_s":-1}}`,
		`{"failover":{"prefer_order":["` + strings.Repeat("x", 300) + `"]}}`,
		`{"enabled":false,"health_check":{"interval_s":-5}}`,
	}
	for _, body := range bad {
		rec := patchTopology(t, id, body)
		if rec.Code != http.StatusBadRequest {
			t.Errorf("PATCH %s: status %d, want 400 (body %s)", body, rec.Code, rec.Body.String())
		}
		tp, err := s.GetTopology(id)
		if err != nil {
			t.Fatal(err)
		}
		if !tp.Enabled || tp.HealthCheck != "" || tp.Failover != "" {
			t.Errorf("PATCH %s mutated topology: %+v", body, tp)
		}
	}
	// Valid partial policy still stores.
	rec := patchTopology(t, id, `{"health_check":{"interval_s":5,"timeout_ms":500,"probe":"tcp","consecutive_down":2,"consecutive_up":1},"failover":{"switch_back_s":60,"max_loss_pct":10,"prefer_order":["hz1"]}}`)
	if rec.Code != http.StatusOK {
		t.Fatalf("valid PATCH: status %d body %s", rec.Code, rec.Body.String())
	}
	tp, err := s.GetTopology(id)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(tp.HealthCheck, `"interval_s":5`) || !strings.Contains(tp.Failover, `"max_loss_pct":10`) {
		t.Fatalf("valid policy not stored: %+v", tp)
	}
}

func TestGenerateTopologyRejectsInvalidBalancing(t *testing.T) {
	withTempConfig(t)
	withMeshStore(t)
	iran, foreign := topogenFixture(t, 1, 1, 1, 1)
	_, err := GenerateTopology(TopoGenRequest{
		Name: "bal-gen", IranServers: iran, ForeignServers: foreign,
		TunnelsPerPair: 1, Engines: []string{"ctunnel"}, Enabled: true,
		HealthCheck: json.RawMessage(`{"interval_s":-1}`),
	})
	if err == nil {
		t.Fatal("GenerateTopology accepted out-of-range health_check")
	}
	_, err = GenerateTopology(TopoGenRequest{
		Name: "bal-gen", IranServers: iran, ForeignServers: foreign,
		TunnelsPerPair: 1, Engines: []string{"ctunnel"}, Enabled: true,
		Failover: json.RawMessage(`"junk"`),
	})
	if err == nil {
		t.Fatal("GenerateTopology accepted scalar failover")
	}
}
