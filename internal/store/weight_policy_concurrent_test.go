package store

// weight_policy_concurrent_test.go — TW-BACKEND1-79 (Backend Developer #1):
// duplicate/concurrent create audit. SetWeightPolicy did DELETE then
// INSERT as two statements; concurrent sets of the same scope could
// both delete, then both insert, leaving duplicate rows whose
// smaller-weight tie-break keeps a stale value.

import (
	"path/filepath"
	"sync"
	"testing"
)

func TestSetWeightPolicyConcurrentSameScopeOneRow(t *testing.T) {
	s, err := Open(filepath.Join(t.TempDir(), "panel.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer s.Close()
	topo, err := s.UpsertTopology(Topology{Name: "main", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	const n = 32
	start := make(chan struct{})
	var wg sync.WaitGroup
	errs := make(chan error, n)
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func(w int) {
			defer wg.Done()
			<-start
			var err error
			for r := 0; r < 10 && err == nil; r++ {
				err = s.SetWeightPolicy(topo, 0, 0, 0, w)
			}
			errs <- err
		}(i + 1)
	}
	close(start)
	wg.Wait()
	close(errs)
	for err := range errs {
		if err != nil {
			t.Fatal(err)
		}
	}
	var rows int
	if err := s.DB().QueryRow(`SELECT count(*) FROM weight_policies
		WHERE topology_id = ? AND tunnel_id IS NULL`, topo).Scan(&rows); err != nil {
		t.Fatal(err)
	}
	if rows != 1 {
		t.Fatalf("weight_policies rows for one scope = %d, want exactly 1", rows)
	}
}
