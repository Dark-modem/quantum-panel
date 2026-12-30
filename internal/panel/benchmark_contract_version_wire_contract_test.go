package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Contract version wire contract: explicit number.
func TestBenchmarkContractVersionWireContract(t *testing.T) {
	data, _ := json.Marshal(benchmarkReport{ContractVersion: 1})
	if !strings.Contains(string(data), `"contract_version":1`) {
		t.Errorf("wire = %s", data)
	}
}
