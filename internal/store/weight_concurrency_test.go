package store

// weight_concurrency_test.go — TW-BACKEND1-85: concurrent duplicate
// weight-set requests (same scope, no idempotency key) must converge on
// exactly one weight_policies row. Regression: SetWeightPolicy ran its
// DELETE and INSERT as two separate statements; two writers could both
// delete, then both insert, leaving duplicate rows for a NULL-scoped
// policy (SQLite UNIQUE treats NULLs as distinct) and WeightFor's
// smaller-weight tie-break then resolved to a stale value instead of
// the last writer's.

import (
	"sync"
	"testing"
)

func TestSetWeightPolicyConcurrentSameScopeSingleRow(t *testing.T) {
	s := openTestStore(t) // temp-file DB: WAL, 6-conn pool, real contention
	topoID, err := s.UpsertTopology(Topology{Name: "weight-race", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	localID, err := s.UpsertServer(Server{Name: "weight-race-local", Role: "iran"})
	if err != nil {
		t.Fatal(err)
	}
	remoteID, err := s.UpsertServer(Server{Name: "weight-race-remote", Role: "foreign"})
	if err != nil {
		t.Fatal(err)
	}
	tunnelID, err := s.UpsertTunnel(Tunnel{
		TunnelKey: "weight-race-tun", TopologyID: topoID,
		LocalServerID: localID, RemoteServerID: remoteID,
		Engine: "matrix", EngineParams: `{}`, Enabled: true,
	})
	if err != nil {
		t.Fatal(err)
	}

	const writers = 16
	const rounds = 8
	for round := 0; round < rounds; round++ {
		start := make(chan struct{})
		errs := make([]error, writers)
		var wg sync.WaitGroup
		for i := 0; i < writers; i++ {
			wg.Add(1)
			go func(i int) {
				defer wg.Done()
				<-start // common barrier: all writers race the same scope
				// Tunnel-scoped policy: local/remote are NULL, the scope
				// the UNIQUE constraint cannot deduplicate.
				errs[i] = s.SetWeightPolicy(topoID, 0, 0, tunnelID, round*writers+i+1)
			}(i)
		}
		close(start)
		wg.Wait()
		for i, err := range errs {
			if err != nil {
				t.Fatalf("round %d writer %d: %v", round, i, err)
			}
		}
		rows, err := s.ListWeights(topoID)
		if err != nil {
			t.Fatal(err)
		}
		if len(rows) != 1 {
			t.Fatalf("round %d: %d weight rows for one scope, want exactly 1: %+v", round, len(rows), rows)
		}
		got, err := s.WeightFor(topoID, localID, remoteID, tunnelID)
		if err != nil {
			t.Fatal(err)
		}
		if got != rows[0].Weight {
			t.Fatalf("round %d: WeightFor = %d, stored row weight = %d; resolved weight must be the single stored row", round, got, rows[0].Weight)
		}
		if got <= round*writers || got > (round+1)*writers {
			t.Fatalf("round %d: WeightFor = %d, want one of this round's written weights", round, got)
		}
	}
}
