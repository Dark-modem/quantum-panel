package coresapifuzz

import (
	"math/rand"
	"testing"
)

func validPayload() Payload {
	return Payload{CoreStatus: "running",
		ObservedAt: "2026-12-28T12:00:00Z", Source: "agent",
		EndpointLabel: "dc-ir-1"}
}

func TestValidPayload(t *testing.T) {
	if errors := Validate(validPayload()); len(errors) != 0 {
		t.Fatalf("expected valid, got %v", errors)
	}
}

// Property: only canonical core statuses are accepted.
func TestPropertyCanonicalStatus(t *testing.T) {
	canonical := map[string]bool{
		"available": true, "installing": true, "installed": true,
		"running": true, "error": true, "unavailable": true,
	}
	candidates := []string{"available", "installing", "installed",
		"running", "error", "unavailable", "online", "up", "down",
		"", "RUNNING", "healthy"}
	for _, status := range candidates {
		payload := validPayload()
		payload.CoreStatus = status
		valid := len(Validate(payload)) == 0
		if valid != canonical[status] {
			t.Fatalf("status %q valid=%v want %v", status, valid, canonical[status])
		}
	}
}

// Property: raw IPs in labels or fields are always rejected.
func TestPropertyRawIPRejected(t *testing.T) {
	rng := rand.New(rand.NewSource(4))
	for i := 0; i < 500; i++ {
		ip := string(rune('0'+rng.Intn(10))) + "92.0.2." +
			string(rune('0'+rng.Intn(10)))
		payload := validPayload()
		payload.EndpointLabel = ip
		if len(Validate(payload)) == 0 {
			t.Fatalf("raw IP label accepted: %q", ip)
		}
		payload = validPayload()
		payload.Fields = map[string]string{"note": ip}
		if len(Validate(payload)) == 0 {
			t.Fatalf("raw IP field accepted: %q", ip)
		}
	}
}

// Property: forbidden fields and secret_ref targets always reject.
func TestPropertyForbiddenFields(t *testing.T) {
	for _, field := range []string{"secret", "token", "password",
		"private_key", "endpoint_ip", "peer_ip", "client_ip",
		"authorization", "cookie"} {
		payload := validPayload()
		payload.Fields = map[string]string{field: "value"}
		if len(Validate(payload)) == 0 {
			t.Fatalf("field %s accepted", field)
		}
	}
	payload := validPayload()
	payload.Fields = map[string]string{"note": "secret://ctunnel/key"}
	if len(Validate(payload)) == 0 {
		t.Fatal("secret_ref target accepted")
	}
}

func FuzzValidate(f *testing.F) {
	f.Add("running", "2026-12-28T12:00:00Z", "agent", "dc-ir-1")
	f.Add("online", "", "unknown", "192.0.2.1")
	f.Fuzz(func(t *testing.T, status, observedAt, source, label string) {
		payload := Payload{CoreStatus: status, ObservedAt: observedAt,
			Source: source, EndpointLabel: label}
		errors := Validate(payload) // must never panic
		if len(errors) == 0 && status == "online" {
			t.Fatal("noncanonical status accepted")
		}
	})
}
