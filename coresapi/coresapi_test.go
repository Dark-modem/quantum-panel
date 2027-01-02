package coresapi

import (
	"encoding/json"
	"os"
	"testing"
)

func loadContract(t *testing.T) map[string]interface{} {
	t.Helper()
	path := os.Getenv("CORES_API_CONTRACT")
	if path == "" {
		path = "../docs/cores-api-contract.v1.json"
	}
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("read contract: %v", err)
	}
	var contract map[string]interface{}
	if err := json.Unmarshal(data, &contract); err != nil {
		t.Fatalf("decode contract: %v", err)
	}
	return contract
}

func TestValidContract(t *testing.T) {
	if errors := ValidateContract(loadContract(t)); len(errors) != 0 {
		t.Fatalf("expected valid, got %v", errors)
	}
}

func TestCounts(t *testing.T) {
	contract := loadContract(t)
	if contract["core_count"] != float64(14) {
		t.Fatalf("core_count = %v, want 14", contract["core_count"])
	}
	if contract["total_methods"] != float64(178) {
		t.Fatalf("total_methods = %v, want 178", contract["total_methods"])
	}
}

func TestOnlyCtunnelEnabled(t *testing.T) {
	contract := loadContract(t)
	var enabled []string
	for _, raw := range contract["cores"].([]interface{}) {
		core := raw.(map[string]interface{})
		if core["can_enable"] == true {
			enabled = append(enabled, core["core"].(string))
		}
	}
	if len(enabled) != 1 || enabled[0] != "ctunnel" {
		t.Fatalf("enabled = %v, want [ctunnel]", enabled)
	}
}

func TestIPRejected(t *testing.T) {
	payload := map[string]interface{}{
		"core": "ctunnel", "core_status": "running", "observed_at": "2026-12-28T04:20:00Z",
		"source": "agent", "endpoint_label": "192.0.2.1",
	}
	if len(ValidatePayload(loadContract(t), payload)) == 0 {
		t.Fatal("expected error")
	}
}

func TestNoncanonicalStatusRejected(t *testing.T) {
	payload := map[string]interface{}{
		"core": "ctunnel", "core_status": "online", "observed_at": "2026-12-28T04:20:00Z",
		"source": "agent",
	}
	if len(ValidatePayload(loadContract(t), payload)) == 0 {
		t.Fatal("expected error")
	}
}

func validPayload() map[string]interface{} {
	return map[string]interface{}{
		"core": "ctunnel", "core_status": "running",
		"tunnel_status": "up", "observed_at": "2026-12-28T04:20:00Z",
		"source": "agent", "metrics": map[string]interface{}{"rtt_ms": nil},
	}
}

func TestValidPayloadEmptyAndErrorStates(t *testing.T) {
	contract := loadContract(t)
	if errors := ValidatePayload(contract, validPayload()); len(errors) != 0 {
		t.Fatalf("valid payload rejected: %v", errors)
	}
	if len(ValidatePayload(contract, map[string]interface{}{})) == 0 {
		t.Fatal("empty payload accepted")
	}
	errorState := validPayload()
	errorState["core_status"] = "error"
	errorState["tunnel_status"] = "down"
	delete(errorState, "metrics")
	if len(ValidatePayload(contract, errorState)) == 0 {
		t.Fatal("error/down without failure_cause accepted")
	}
	errorState["failure_cause"] = "process_died"
	if errors := ValidatePayload(contract, errorState); len(errors) != 0 {
		t.Fatalf("explained error state rejected: %v", errors)
	}
}

func TestPayloadMissingAndBadFieldsRejected(t *testing.T) {
	contract := loadContract(t)
	for name, mutate := range map[string]func(map[string]interface{}){
		"unknown core": func(p map[string]interface{}) { p["core"] = "nope" },
		"bad observed_at": func(p map[string]interface{}) {
			p["observed_at"] = "yesterday"
		},
		"empty source": func(p map[string]interface{}) { p["source"] = " " },
		"bad tunnel_status": func(p map[string]interface{}) {
			p["tunnel_status"] = "online"
		},
		"metrics while down": func(p map[string]interface{}) {
			p["tunnel_status"] = "down"
			p["failure_cause"] = "link_down"
		},
		"string metric": func(p map[string]interface{}) {
			p["metrics"] = map[string]interface{}{"rtt_ms": "fast"}
		},
	} {
		payload := validPayload()
		mutate(payload)
		if len(ValidatePayload(contract, payload)) == 0 {
			t.Fatalf("%s accepted", name)
		}
	}
}
