package panel

import (
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// Dashboard spec Q5 contract: overview traffic windows are real
// cumulative byte totals. Billable/upload/payload figures are the
// Iran side's; wire/payload rx/tx are all sides. No rate fields may
// appear under a totals contract.
func TestUITrafficWindowBlockCumulativeMapping(t *testing.T) {
	all := store.Usage{WireRx: 1000, WireTx: 2000, PayloadRx: 800, PayloadTx: 1600}
	iran := store.Usage{WireRx: 600, WireTx: 900, PayloadRx: 500, PayloadTx: 700}
	got := uiTrafficWindowBlock(all, iran)

	want := map[string]uint64{
		"billable_download_bytes": 600,
		"upload_bytes":            900,
		"payload_download_bytes":  500,
		"payload_upload_bytes":    700,
		"wire_rx_bytes":           1000,
		"wire_tx_bytes":           2000,
		"payload_rx_bytes":        800,
		"payload_tx_bytes":        1600,
	}
	if len(got) != len(want) {
		t.Errorf("unexpected keys: %v", got)
	}
	for k, v := range want {
		if got[k] != v {
			t.Errorf("%s = %v, want %d", k, got[k], v)
		}
	}
}

func TestUITrafficWindowBlockZeroIsHonest(t *testing.T) {
	got := uiTrafficWindowBlock(store.Usage{}, store.Usage{})
	for k, v := range got {
		if v != uint64(0) {
			t.Errorf("%s = %v, want 0 for an empty window", k, v)
		}
	}
}
