// Package coresapifuzz holds property checks for the panel cores API
// contract payload rules (quantum-panel PR #153): canonical core
// statuses, observed_at/source required, no raw IPs or secrets,
// labels only. Stdlib only; no server test.
package coresapifuzz

import (
	"regexp"
	"strings"
)

// Payload is one cores API payload.
type Payload struct {
	CoreStatus    string
	ObservedAt    string
	Source        string
	EndpointLabel string
	Fields        map[string]string
}

var canonicalCore = map[string]bool{
	"available": true, "installing": true, "installed": true,
	"running": true, "error": true, "unavailable": true,
}

var forbiddenFields = map[string]bool{
	"secret": true, "token": true, "password": true,
	"private_key": true, "endpoint_ip": true, "peer_ip": true,
	"client_ip": true, "authorization": true, "cookie": true,
}

var ipv4Re = regexp.MustCompile(`\b(?:\d{1,3}\.){3}\d{1,3}\b`)

// Validate returns payload rule violations.
func Validate(payload Payload) []string {
	var errors []string
	if !canonicalCore[payload.CoreStatus] {
		errors = append(errors, "core_status must be canonical (PR #40)")
	}
	if payload.ObservedAt == "" {
		errors = append(errors, "observed_at required")
	}
	if payload.Source != "agent" && payload.Source != "panel_probe" &&
		payload.Source != "benchmark" && payload.Source != "lab" {
		errors = append(errors, "source must be agent/panel_probe/benchmark/lab")
	}
	if ipv4Re.MatchString(payload.EndpointLabel) {
		errors = append(errors, "raw IP in endpoint_label; labels only")
	}
	for field, value := range payload.Fields {
		if forbiddenFields[field] {
			errors = append(errors, "forbidden field: "+field)
		}
		if ipv4Re.MatchString(value) {
			errors = append(errors, "raw IP in payload")
		}
		if strings.HasPrefix(value, "secret://") {
			errors = append(errors, "secret_ref target in payload")
		}
	}
	return errors
}
