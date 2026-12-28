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

// ValidatePayload checks one cores payload against the contract.
func ValidatePayload(contract, payload map[string]interface{}) []string {
	var errors []string
	scan(payload, &errors)
	statuses := map[string]bool{}
	if list, ok := contract["core_status"].([]interface{}); ok {
		for _, item := range list {
			if s, ok := item.(string); ok {
				statuses[s] = true
			}
		}
	}
	if status, _ := payload["core_status"].(string); !statuses[status] {
		errors = append(errors, "core_status must be canonical (PR #40)")
	}
	for _, field := range []string{"observed_at", "source"} {
		if _, ok := payload[field]; !ok {
			errors = append(errors, fmt.Sprintf("missing field: %s", field))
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
