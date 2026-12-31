package panel

// mesh_patch_unknown_field_test.go — Backend Developer #1, TW-BACKEND1-64.
// Backward-compat / unknown-field audit of the agent/topology/tunnel APIs
// on fresh dev: a mesh topology/tunnel PATCH whose body carries no
// recognised field at all — {} , null, a typo such as {"enable":false},
// or a field this endpoint does not edit such as {"name":"x"} — used to
// answer 200 {"ok":true} and change nothing, so an operator or an old
// client believed a topology/tunnel had been disabled or renamed when it
// had not. Such a body must now answer 400 E-IN-02 and leave the row
// untouched. An unknown extra field beside a recognised one stays
// accepted (forward compatibility for newer clients), and a recognised
// field keeps its exact previous effect.

import (
	"fmt"
	"strings"
	"testing"
)

func TestMeshPatchNoRecognisedFieldRejected(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	topos, err := s.ListTopologies()
	if err != nil || len(topos) != 1 {
		t.Fatalf("seed topologies: %v %v", topos, err)
	}
	topoID := topos[0].ID
	tuns, err := s.ListTunnels(topoID)
	if err != nil || len(tuns) == 0 {
		t.Fatalf("seed tunnels: %v %v", tuns, err)
	}
	tunID := tuns[0].ID

	reject := []string{
		`{}`,
		`null`,
		`{"enable":false}`,
		`{"name":"renamed"}`,
		`{"enabled":null}`,
		`{"future_field":{"deep":[1,2]}}`,
	}
	for _, path := range []string{
		fmt.Sprintf("/api/mesh/topologies/%d", topoID),
		fmt.Sprintf("/api/mesh/tunnels/%d", tunID),
	} {
		for _, body := range reject {
			code, raw := patchRaw(c, srv, path, jsonRaw(body))
			if code != 400 || !strings.Contains(raw, "E-IN-02") {
				t.Errorf("PATCH %s %s: status %d body %s, want 400 E-IN-02", path, body, code, raw)
			}
		}
	}

	// Nothing changed: both rows are still enabled.
	if tp, err := s.GetTopology(topoID); err != nil || !tp.Enabled {
		t.Fatalf("topology after rejected patches: %+v %v, want enabled", tp, err)
	}
	if tn, err := s.GetTunnel(tunID); err != nil || !tn.Enabled {
		t.Fatalf("tunnel after rejected patches: %+v %v, want enabled", tn, err)
	}

	// A recognised field still applies, and an unknown extra field beside
	// it stays accepted for forward compatibility.
	code, raw := patchRaw(c, srv, fmt.Sprintf("/api/mesh/topologies/%d", topoID),
		jsonRaw(`{"enabled":false,"future_field":1}`))
	if code != 200 {
		t.Fatalf("topology recognised+unknown patch: %d %s, want 200", code, raw)
	}
	if tp, err := s.GetTopology(topoID); err != nil || tp.Enabled {
		t.Fatalf("topology after enabled=false: %+v %v, want disabled", tp, err)
	}
	code, raw = patchRaw(c, srv, fmt.Sprintf("/api/mesh/tunnels/%d", tunID),
		jsonRaw(`{"enabled":false,"future_field":1}`))
	if code != 200 {
		t.Fatalf("tunnel recognised+unknown patch: %d %s, want 200", code, raw)
	}
	if tn, err := s.GetTunnel(tunID); err != nil || tn.Enabled {
		t.Fatalf("tunnel after enabled=false: %+v %v, want disabled", tn, err)
	}
}

// jsonRaw lets patchRaw send a literal JSON body (including null and
// typo'd keys) instead of a marshalled map.
type jsonRaw string

func (r jsonRaw) MarshalJSON() ([]byte, error) { return []byte(r), nil }
