// Package coresapi validates docs/cores-api-contract.v1.json and cores
// payloads (panel PR #153). Go port of validate_cores_api.py, same
// behavior: 14 cores, 178 methods, only ctunnel can_enable, canonical
// PR #40 statuses, no raw IPs or secrets. Stdlib only.
package coresapi

import (
	"encoding/json"
	"fmt"
	"os"
	"regexp"
	"strings"
	"time"
)

var forbidden = map[string]bool{
	"secret": true, "token": true, "password": true, "private_key": true,
	"endpoint_ip": true, "peer_ip": true, "client_ip": true,
	"authorization": true, "cookie": true,
}

var ipv4Re = regexp.MustCompile(`\b(?:\d{1,3}\.){3}\d{1,3}\b`)

func scan(obj interface{}, errors *[]string) {
	switch v := obj.(type) {
	case map[string]interface{}:
		for key, value := range v {
			if forbidden[key] {
				*errors = append(*errors, fmt.Sprintf("forbidden field: %s", key))
			}
			scan(value, errors)
		}
	case []interface{}:
		for _, item := range v {
			scan(item, errors)
		}
	case string:
		if ipv4Re.MatchString(v) {
			*errors = append(*errors, fmt.Sprintf("raw IP in payload: %s", v))
		}
	}
}

func asInt(v interface{}) (int, bool) {
	f, ok := v.(float64)
	if !ok || f != float64(int(f)) {
		return 0, false
	}
	return int(f), true
}

// ValidateContract checks the cores API contract document.
func ValidateContract(contract map[string]interface{}) []string {
	var errors []string
	if v, ok := asInt(contract["contract_version"]); !ok || v != 1 {
		errors = append(errors, "contract_version must be 1")
	}
	cores, _ := contract["cores"].([]interface{})
	if len(cores) != 14 {
		errors = append(errors, "exactly 14 cores required")
	}
	if v, ok := asInt(contract["core_count"]); !ok || v != 14 {
		errors = append(errors, "exactly 14 cores required")
	}
	total := 0
	for _, raw := range cores {
		core, _ := raw.(map[string]interface{})
		name, _ := core["core"].(string)
		count, _ := asInt(core["method_count"])
		total += count
		methods, _ := core["methods"].([]interface{})
		ids := map[int]bool{}
		for _, rawMethod := range methods {
			method, _ := rawMethod.(map[string]interface{})
			id, _ := asInt(method["method_id"])
			ids[id] = true
		}
		if len(methods) != count || len(ids) != len(methods) {
			errors = append(errors, fmt.Sprintf("%s: method ids/count mismatch", name))
		}
		canEnable := core["can_enable"] == true
		if name != "ctunnel" && canEnable {
			errors = append(errors, fmt.Sprintf(
				"%s: can_enable must be false until roadmap turn", name))
		}
		if !canEnable {
			if reason, _ := core["block_reason"].(string); reason == "" {
				errors = append(errors, fmt.Sprintf(
					"%s: block_reason required when can_enable false", name))
			}
		}
	}
	if v, ok := asInt(contract["total_methods"]); !ok || v != total {
		errors = append(errors, "total_methods mismatch")
	}
	scan(contract, &errors)
	return errors
}

func enumSet(contract map[string]interface{}, key string) map[string]bool {
	set := map[string]bool{}
	if list, ok := contract[key].([]interface{}); ok {
		for _, item := range list {
			if s, ok := item.(string); ok {
				set[s] = true
			}
		}
	}
	return set
}

// ValidatePayload checks one cores payload against the contract,
// including the dashboard empty/error states: a payload must identify
// a known core, carry a real RFC3339 UTC observed_at and a non-empty
// source, use only canonical tunnel/benchmark/failure enums, explain
// error/down states with a failure_cause, and carry metrics only in
// up/degraded/failover (null metric values stay null, never zero).
func ValidatePayload(contract, payload map[string]interface{}) []string {
	var errors []string
	scan(payload, &errors)
	if len(payload) == 0 {
		return append(errors, "payload must not be empty")
	}
	knownCores := map[string]bool{}
	if cores, ok := contract["cores"].([]interface{}); ok {
		for _, raw := range cores {
			if core, ok := raw.(map[string]interface{}); ok {
				if name, ok := core["core"].(string); ok {
					knownCores[name] = true
				}
			}
		}
	}
	if core, _ := payload["core"].(string); !knownCores[core] {
		errors = append(errors, "core must be one of the contract cores")
	}
	coreStatus, _ := payload["core_status"].(string)
	if !enumSet(contract, "core_status")[coreStatus] {
		errors = append(errors, "core_status must be canonical (PR #40)")
	}
	tunnelStatus, hasTunnel := payload["tunnel_status"].(string)
	if _, present := payload["tunnel_status"]; present &&
		(!hasTunnel || !enumSet(contract, "tunnel_status")[tunnelStatus]) {
		errors = append(errors, "tunnel_status must be canonical (PR #40)")
	}
	if value, present := payload["benchmark_status"]; present {
		if status, ok := value.(string); !ok ||
			!enumSet(contract, "benchmark_status")[status] {
			errors = append(errors, "benchmark_status must be canonical (PR #40)")
		}
	}
	failureCause, hasCause := payload["failure_cause"].(string)
	if _, present := payload["failure_cause"]; present &&
		(!hasCause || !enumSet(contract, "failure_cause")[failureCause]) {
		errors = append(errors, "failure_cause must be canonical (PR #40)")
	}
	needsCause := coreStatus == "error" || tunnelStatus == "down" ||
		tunnelStatus == "degraded" || tunnelStatus == "failover"
	if needsCause && !hasCause {
		errors = append(errors,
			"failure_cause required for error/down/degraded/failover states")
	}
	observedAt, _ := payload["observed_at"].(string)
	if observedAt == "" || !strings.HasSuffix(observedAt, "Z") {
		errors = append(errors, "observed_at must be RFC3339 UTC")
	} else if _, err := time.Parse(time.RFC3339, observedAt); err != nil {
		errors = append(errors, "observed_at must be RFC3339 UTC")
	}
	if source, _ := payload["source"].(string); strings.TrimSpace(source) == "" {
		errors = append(errors, "source must be a non-empty string")
	}
	if rawMetrics, present := payload["metrics"]; present {
		metrics, ok := rawMetrics.(map[string]interface{})
		if !ok {
			errors = append(errors, "metrics must be an object or absent")
		} else {
			if tunnelStatus != "up" && tunnelStatus != "degraded" &&
				tunnelStatus != "failover" {
				errors = append(errors,
					"metrics only in up/degraded/failover")
			}
			for name, value := range metrics {
				if value == nil {
					continue // null is not zero
				}
				if _, isNumber := value.(float64); !isNumber {
					errors = append(errors,
						fmt.Sprintf("metric %s must be a number or null", name))
				}
			}
		}
	}
	return errors
}

// ValidateFile reads and validates a contract file.
func ValidateFile(path string) []string {
	data, err := os.ReadFile(path)
	if err != nil {
		return []string{err.Error()}
	}
	var contract map[string]interface{}
	if err := json.Unmarshal(data, &contract); err != nil {
		return []string{err.Error()}
	}
	return ValidateContract(contract)
}
