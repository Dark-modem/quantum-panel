package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// published_at contract: omitted when unknown, verbatim when set.
func TestCoresPublishedAtContract(t *testing.T) {
	unknown, _ := json.Marshal(coreRow{Core: "frp"})
	if strings.Contains(string(unknown), "published_at") {
		t.Errorf("wire = %s, want published_at omitted", unknown)
	}
	known, _ := json.Marshal(coreRow{Core: "frp", PublishedAt: "2026-12-01T00:00:00Z"})
	if !strings.Contains(string(known), `"published_at":"2026-12-01T00:00:00Z"`) {
		t.Errorf("wire = %s, want published_at verbatim", known)
	}
}
