package panel

// uiapi_known_engine_store_error_test.go — a store failure while
// checking whether an engine is known must surface as an error,
// never as "unknown engine".

import "testing"

func TestKnownEngineNameStoreErrorNotUnknown(t *testing.T) {
	_ = uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)

	if _, err := s.DB().Exec("DROP TABLE agent_engines"); err != nil {
		t.Fatal(err)
	}

	known, err := knownEngineName(s, agIr, "some-unlisted-engine")
	if err == nil {
		t.Fatalf("store failure must error, got known=%v err=nil", known)
	}
	if known {
		t.Fatal("store failure must not report the engine as known")
	}
}
