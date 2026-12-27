package panel

import (
	"errors"
	"testing"
)

func TestCoresDataState(t *testing.T) {
	if got := coresDataState(0, errors.New("feed down")); got != "error" {
		t.Errorf("feed failure: got %q, want error", got)
	}
	if got := coresDataState(3, errors.New("feed down")); got != "error" {
		t.Errorf("feed failure with rows: got %q, want error", got)
	}
	if got := coresDataState(0, nil); got != "empty" {
		t.Errorf("no cores: got %q, want empty", got)
	}
	if got := coresDataState(2, nil); got != "ready" {
		t.Errorf("cores present: got %q, want ready", got)
	}
}
