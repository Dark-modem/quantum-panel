package panel

// frp_compat.go — BACKEND-48: the FRP driver has always consumed
// server_addr/dashboard_port. Rows written before BACKEND-47 still carry
// the old remote_addr/dash_port spellings, and compileDesiredV2 used to
// forward them verbatim, so the driver saw empty values. This is a
// boundary-only translation: the stored tunnel row is never rewritten.

import (
	"encoding/json"
	"fmt"
	"strings"
)

// normalizeLegacyFRPParams translates the two pre-driver FRP spellings at
// compile time. A non-empty new key wins only when the old alias is
// empty; two non-empty, different values are a hard error (never guess).
func normalizeLegacyFRPParams(tunnelID string, raw json.RawMessage) (json.RawMessage, error) {
	if len(raw) == 0 {
		return raw, nil
	}
	var m map[string]json.RawMessage
	if err := json.Unmarshal(raw, &m); err != nil || m == nil {
		// Non-object / invalid JSON keeps the historical verbatim path;
		// the agent's typed Validate remains the fail-safe.
		return raw, nil
	}

	hostRaw, hasHost := m["remote_addr"]
	newHostRaw, hasNewHost := m["server_addr"]
	if hasHost {
		oldHost, err := frpCompatString(hostRaw)
		if err != nil {
			return nil, fmt.Errorf("frp tunnel %q: remote_addr: %w", tunnelID, err)
		}
		newHost := ""
		if hasNewHost {
			newHost, err = frpCompatString(newHostRaw)
			if err != nil {
				return nil, fmt.Errorf("frp tunnel %q: server_addr: %w", tunnelID, err)
			}
		}
		if newHost != "" && oldHost != "" && newHost != oldHost {
			return nil, fmt.Errorf("frp tunnel %q: remote_addr %q conflicts with server_addr %q; refusing to guess",
				tunnelID, oldHost, newHost)
		}
		if newHost == "" {
			newHost = oldHost
		}
		encoded, _ := json.Marshal(newHost)
		m["server_addr"] = encoded
		delete(m, "remote_addr")
	}

	portRaw, hasPort := m["dash_port"]
	newPortRaw, hasNewPort := m["dashboard_port"]
	if hasPort {
		oldPort, err := frpCompatInt(portRaw)
		if err != nil {
			return nil, fmt.Errorf("frp tunnel %q: dash_port: %w", tunnelID, err)
		}
		newPort := 0
		if hasNewPort {
			newPort, err = frpCompatInt(newPortRaw)
			if err != nil {
				return nil, fmt.Errorf("frp tunnel %q: dashboard_port: %w", tunnelID, err)
			}
		}
		if newPort != 0 && oldPort != 0 && newPort != oldPort {
			return nil, fmt.Errorf("frp tunnel %q: dash_port %d conflicts with dashboard_port %d; refusing to guess",
				tunnelID, oldPort, newPort)
		}
		if newPort == 0 {
			newPort = oldPort
		}
		encoded, _ := json.Marshal(newPort)
		m["dashboard_port"] = encoded
		delete(m, "dash_port")
	}

	if !hasHost && !hasPort {
		return raw, nil
	}
	out, err := json.Marshal(m)
	if err != nil {
		return nil, fmt.Errorf("frp tunnel %q: re-encode params: %w", tunnelID, err)
	}
	return out, nil
}

func frpCompatString(raw json.RawMessage) (string, error) {
	var s string
	if err := json.Unmarshal(raw, &s); err != nil {
		return "", fmt.Errorf("must be a string")
	}
	return strings.TrimSpace(s), nil
}

// normalizeMatrixInstanceParam stamps the legacy matrix instance at the
// compile boundary when a matrix tunnel's stored params carry no usable
// instance (missing, empty, or whitespace-only). Matrix tunnels created
// before the instance field existed — and tunnels whose params defaulted
// to "{}" in the store — reach the agent verbatim today and are rejected
// by the agent's fail-closed Validate ("matrix: invalid instance \"\"")
// on every boot and push. The legacy instance "matrix" is the documented
// default (see matrixLegacyInstance and the topology wizard's legacy
// path, which omits the field), so the COPY sent in the desired document
// gets instance:"matrix"; the stored row is never rewritten. A present,
// valid instance (matrix, matrix2, ...) passes through untouched. A
// present but invalid instance is a hard error — never guess — so the
// compile fails loudly and sends nothing (the FRP-conflict precedent).
// Non-object params (including empty) are healed the same way: the agent
// requires an object with a valid instance, so there is nothing verbatim
// worth preserving.
func normalizeMatrixInstanceParam(tunnelID string, raw json.RawMessage) (json.RawMessage, error) {
	deflt := func() (json.RawMessage, error) {
		out, err := json.Marshal(map[string]json.RawMessage{
			"instance": json.RawMessage(`"matrix"`),
		})
		if err != nil {
			return nil, fmt.Errorf("matrix tunnel %q: re-encode params: %w", tunnelID, err)
		}
		return out, nil
	}
	if len(raw) == 0 {
		return deflt()
	}
	var m map[string]json.RawMessage
	if err := json.Unmarshal(raw, &m); err != nil || m == nil {
		return deflt()
	}
	instRaw, has := m["instance"]
	if !has {
		m["instance"] = json.RawMessage(`"matrix"`)
	} else {
		inst, err := frpCompatString(instRaw)
		if err != nil {
			return nil, fmt.Errorf("matrix tunnel %q: instance: %w", tunnelID, err)
		}
		if inst == "" {
			m["instance"] = json.RawMessage(`"matrix"`)
		} else if !(matrixInstance{ID: inst}).valid() {
			return nil, fmt.Errorf("matrix tunnel %q: invalid instance %q; refusing to guess", tunnelID, inst)
		} else {
			// Valid and present: pass through untouched (verbatim bytes).
			return raw, nil
		}
	}
	out, err := json.Marshal(m)
	if err != nil {
		return nil, fmt.Errorf("matrix tunnel %q: re-encode params: %w", tunnelID, err)
	}
	return out, nil
}

func frpCompatInt(raw json.RawMessage) (int, error) {
	var n int
	if err := json.Unmarshal(raw, &n); err != nil {
		return 0, fmt.Errorf("must be an integer")
	}
	return n, nil
}
