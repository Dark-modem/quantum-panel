package panel

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// Phase 1 benchmark contract: POST /api/benchmark/run rejects malformed
// JSON and invalid custom targets with an explicit E-IN-06 error instead
// of silently ignoring the input and probing defaults. Rejection happens
// before any probe runs.
func TestBenchmarkRunRejectsInvalidInput(t *testing.T) {
	withTempConfig(t)
	cases := []struct {
		name string
		body string
	}{
		{"malformed json", `{"target_host":`},
		{"wrong type", `{"frp_port":"7000"}`},
		{"trailing data", `{} {}`},
		{"invalid host", `{"target_host":"not a host!"}`},
		{"host with shell metachars", `{"target_host":"example.com;id"}`},
		{"negative frp port", `{"frp_port":-1}`},
		{"wss port too large", `{"wss_port":65536}`},
		{"ssh port too large", `{"ssh_port":70000}`},
		{"negative backhaul port", `{"backhaul_port":-3080}`},
		{"master is not a target_role", `{"target_role":"master"}`},
		{"unknown target_role", `{"target_role":"edge"}`},
	}
	for _, tc := range cases {
		rr := httptest.NewRecorder()
		req := httptest.NewRequest("POST", "/api/benchmark/run", strings.NewReader(tc.body))
		handleBenchmarkRun(rr, req)
		if rr.Code != http.StatusBadRequest {
			t.Errorf("%s: got %d, want 400 (%s)", tc.name, rr.Code, rr.Body.String())
		}
		if !strings.Contains(rr.Body.String(), `"E-IN-06"`) {
			t.Errorf("%s: want E-IN-06, got %s", tc.name, rr.Body.String())
		}
	}
}

func TestValidateBenchmarkRunRequestAcceptsDefaultsAndValidTarget(t *testing.T) {
	valid := []benchmarkRunRequest{
		{},
		{TargetHost: "127.0.0.1", TargetRole: "iran", FrpPort: 7000, WssPort: 8443, SshPort: 22, BackhaulPort: 3080},
		{TargetHost: "peer.example.com"},
		{TargetRole: "foreign"},
		{TargetHost: "https://peer.example.com:8443/path"},
		{TargetHost: "::1"},
		{FrpPort: 1, WssPort: 65535},
	}
	for _, req := range valid {
		if err := validateBenchmarkRunRequest(req); err != nil {
			t.Errorf("valid request %+v rejected: %v", req, err)
		}
	}
}
