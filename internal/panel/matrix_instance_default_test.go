// matrix_instance_default_test.go — a matrix tunnel stored without a
// usable instance (params "{}" — the store default — empty, or an empty
// instance string) compiled verbatim and the agent rejected it at every
// boot/preflight with `matrix: invalid instance ""`. The compile
// boundary now stamps the legacy instance "matrix" into the COPY sent
// (stored row never rewritten, mirroring normalizeLegacyFRPParams);
// create/patch apply the same default so new rows are stored valid,
// and an explicit invalid instance is refused loudly at creation.
//
// Hermetic: no network, no host commands.

package panel

import (
	"encoding/json"
	"strconv"
	"strings"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
	"github.com/Dark-modem/quantum-protocol"
)

func matrixInstanceCompile(t *testing.T, params string) (protocol.TunnelSpec, error) {
	t.Helper()
	s, sv, peer, topoID := phase45CompileFixture(t)
	key := "mx-def"
	if _, err := s.UpsertTunnel(store.Tunnel{TunnelKey: key, TopologyID: topoID,
		LocalServerID: sv, RemoteServerID: peer, Engine: "matrix",
		EngineParams: params, Enabled: true}); err != nil {
		t.Fatalf("store: %v", err)
	}
	ag, err := s.GetAgent("agt_0a0a0a0a0a0a")
	if err != nil {
		t.Fatal(err)
	}
	desired, skip, warnings, err := compileDesiredV2(s, ag)
	if err != nil {
		return protocol.TunnelSpec{}, err
	}
	if skip != "" {
		t.Fatalf("compile must not skip: %q warnings=%v", skip, warnings)
	}
	for _, spec := range desired.Tunnels {
		if spec.ID == key {
			return spec, nil
		}
	}
	t.Fatalf("compiled spec %q missing (warnings=%v)", key, warnings)
	return protocol.TunnelSpec{}, nil
}

func matrixInstanceOf(t *testing.T, raw string) string {
	t.Helper()
	var m map[string]any
	if err := json.Unmarshal([]byte(raw), &m); err != nil {
		t.Fatalf("compiled params are not a JSON object: %v (%s)", err, raw)
	}
	inst, _ := m["instance"].(string)
	return inst
}

func TestMatrixInstanceDefaultedAtCompile(t *testing.T) {
	cases := []struct{ name, params, want string }{
		{"store default empty object", `{}`, "matrix"},
		{"empty string params", ``, "matrix"},
		{"empty instance", `{"instance":""}`, "matrix"},
		{"whitespace instance", `{"instance":"  "}`, "matrix"},
		{"other keys kept, instance stamped", `{"role":"hub"}`, "matrix"},
		{"explicit legacy", `{"instance":"matrix"}`, "matrix"},
		{"explicit matrix2 passes through", `{"instance":"matrix2"}`, "matrix2"},
		{"explicit matrix17 passes through", `{"instance":"matrix17"}`, "matrix17"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			spec, err := matrixInstanceCompile(t, tc.params)
			if err != nil {
				t.Fatalf("params %s must compile after the boundary default: %v", tc.params, err)
			}
			if got := matrixInstanceOf(t, string(spec.EngineParams)); got != tc.want {
				t.Fatalf("compiled instance = %q, want %q (params %s -> %s)", got, tc.want, tc.params, spec.EngineParams)
			}
			if tc.params == `{"role":"hub"}` {
				var m map[string]any
				if err := json.Unmarshal(spec.EngineParams, &m); err != nil || m["role"] != "hub" {
					t.Fatalf("non-instance keys lost in %s", spec.EngineParams)
				}
			}
		})
	}
}

func TestMatrixInstanceInvalidRefusedAtCompile(t *testing.T) {
	// An explicit but invalid instance is never guessed: the compile
	// fails loudly and sends nothing (the FRP-conflict precedent).
	for _, bad := range []string{`{"instance":"bogus"}`, `{"instance":"matrix1"}`, `{"instance":"matrix0"}`, `{"instance":42}`} {
		if _, err := matrixInstanceCompile(t, bad); err == nil {
			t.Fatalf("params %s must refuse at compile, got no error", bad)
		}
	}
}

// The store row keeps its original params: the heal lives only in the
// desired document copy (same contract as the FRP boundary translation).
func TestMatrixInstanceCompileDoesNotRewriteStore(t *testing.T) {
	s, sv, peer, topoID := phase45CompileFixture(t)
	key := "mx-norewrite"
	if _, err := s.UpsertTunnel(store.Tunnel{TunnelKey: key, TopologyID: topoID,
		LocalServerID: sv, RemoteServerID: peer, Engine: "matrix",
		EngineParams: `{}`, Enabled: true}); err != nil {
		t.Fatalf("store: %v", err)
	}
	ag, err := s.GetAgent("agt_0a0a0a0a0a0a")
	if err != nil {
		t.Fatal(err)
	}
	if _, _, _, err := compileDesiredV2(s, ag); err != nil {
		t.Fatal(err)
	}
	stored, err := s.GetTunnelByKey(key)
	if err != nil {
		t.Fatal(err)
	}
	if stored.EngineParams != `{}` {
		t.Fatalf("stored params rewritten to %q; compile must heal only the sent copy", stored.EngineParams)
	}
}

// Pre-policy Matrix rows keep their normal PATCH validation: default an
// absent instance, preserve matrix2, and reject invalid values unchanged.
func TestLegacyMatrixTunnelMaintenanceDefaultsInstance(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, frServer, agIr, agFr := uiSeedWorld(t, s)
	// matrix is a kernel engine (no artifact gate), but the readiness
	// gate still requires it enabled on both endpoint agents.
	for _, ag := range []string{agIr, agFr} {
		if err := s.SetAgentEngineDesired(ag, "matrix", true); err != nil {
			t.Fatal(err)
		}
	}
	c := meshSession(t)

	post := func(key string, params map[string]any) (int, string) {
		t.Helper()
		body := map[string]any{
			"topology_id": 1, "local_server_id": 1, "remote_server_id": frServer,
			"tunnel_key": key, "engine": "matrix", "enabled": true,
		}
		if params != nil {
			body["engine_params"] = params
		}
		// These rows predate the restriction. Validate normalization through
		// the retained PATCH path; POST must no longer create Matrix rows.
		id, err := s.UpsertTunnel(store.Tunnel{TunnelKey: key, TopologyID: 1, LocalServerID: 1, RemoteServerID: frServer, Engine: "matrix", EngineParams: "{}", Enabled: true})
		if err != nil {
			t.Fatal(err)
		}
		resp, text := meshPutRaw(t, c, srv, "PATCH", "/api/mesh/tunnels/"+strconv.FormatInt(id, 10), body)
		return resp.StatusCode, text
	}

	// No engine_params at all -> stored with the legacy default.
	if code, text := post("mx-create-1", nil); code != 200 {
		t.Fatalf("create without params: %d %s", code, text)
	}
	stored, err := s.GetTunnelByKey("mx-create-1")
	if err != nil {
		t.Fatal(err)
	}
	if got := matrixInstanceOf(t, stored.EngineParams); got != "matrix" {
		t.Fatalf("stored instance = %q, want legacy default matrix (stored %s)", got, stored.EngineParams)
	}

	// Empty object -> legacy default.
	if code, text := post("mx-create-2", map[string]any{}); code != 200 {
		t.Fatalf("create with {}: %d %s", code, text)
	}
	stored, err = s.GetTunnelByKey("mx-create-2")
	if err != nil {
		t.Fatal(err)
	}
	if got := matrixInstanceOf(t, stored.EngineParams); got != "matrix" {
		t.Fatalf("stored instance = %q, want matrix (stored %s)", got, stored.EngineParams)
	}

	// Explicit valid matrix2 -> stored untouched.
	if code, text := post("mx-create-3", map[string]any{"instance": "matrix2"}); code != 200 {
		t.Fatalf("create matrix2: %d %s", code, text)
	}
	stored, err = s.GetTunnelByKey("mx-create-3")
	if err != nil {
		t.Fatal(err)
	}
	if got := matrixInstanceOf(t, stored.EngineParams); got != "matrix2" {
		t.Fatalf("stored instance = %q, want matrix2 untouched (stored %s)", got, stored.EngineParams)
	}

	// Explicit invalid instance -> refused, naming the field, nothing stored.
	code, text := post("mx-create-bad", map[string]any{"instance": "bogus"})
	if code != 400 {
		t.Fatalf("invalid instance must refuse (400), got %d: %s", code, text)
	}
	if !strings.Contains(text, "E-IN-06") || !strings.Contains(text, "instance") {
		t.Fatalf("refusal must be E-IN-06 naming the instance field: %s", text)
	}
	if unchanged, err := s.GetTunnelByKey("mx-create-bad"); err != nil || unchanged.EngineParams != "{}" {
		t.Fatal("refusal modified the preexisting Matrix row")
	}

	// Patch to an invalid instance is refused too, stored row unchanged.
	tun, err := s.GetTunnelByKey("mx-create-1")
	if err != nil {
		t.Fatal(err)
	}
	resp, text := meshPutRaw(t, c, srv, "PATCH", "/api/mesh/tunnels/"+strconv.FormatInt(tun.ID, 10), map[string]any{
		"engine_params": map[string]any{"instance": "matrix1"},
	})
	if resp.StatusCode != 400 || !strings.Contains(text, "instance") {
		t.Fatalf("patch invalid instance must refuse naming the field: %d %s", resp.StatusCode, text)
	}
	stored, err = s.GetTunnel(tun.ID)
	if err != nil {
		t.Fatal(err)
	}
	if got := matrixInstanceOf(t, stored.EngineParams); got != "matrix" {
		t.Fatalf("stored instance after refused patch = %q, want unchanged matrix", got)
	}
}
