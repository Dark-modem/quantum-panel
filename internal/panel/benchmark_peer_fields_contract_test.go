package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Peer fields contract: peer_url/peer_internal_ip explicit.
func TestBenchmarkPeerFieldsContract(t *testing.T) {
	data, _ := json.Marshal(benchmarkReport{PeerURL: "https://peer", PeerInternalIP: "10.0.0.2"})
	for _, want := range []string{`"peer_url":"https://peer"`, `"peer_internal_ip":"10.0.0.2"`} {
		if !strings.Contains(string(data), want) {
			t.Errorf("wire = %s, want %s", data, want)
		}
	}
}
