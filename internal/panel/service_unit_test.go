package panel

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// stubPanelUnits points the resolver seams at a temp unit dir holding the
// given unit files (empty = none). Restores on cleanup.
func stubPanelUnits(t *testing.T, units ...string) string {
	t.Helper()
	dir := t.TempDir()
	oldDir, oldExists := panelUnitDir, panelUnitFileExists
	panelUnitDir = dir
	panelUnitFileExists = func(name string) bool {
		_, err := os.Stat(filepath.Join(dir, name))
		return err == nil
	}
	t.Cleanup(func() {
		panelUnitDir = oldDir
		panelUnitFileExists = oldExists
	})
	for _, u := range units {
		if err := os.WriteFile(filepath.Join(dir, u), []byte("[Unit]\n"), 0644); err != nil {
			t.Fatal(err)
		}
	}
	return dir
}

// TestResolvePanelUnitPrefersQuantum pins the migration order.
func TestResolvePanelUnitPrefersQuantum(t *testing.T) {
	stubPanelUnits(t)
	if got := resolvePanelUnit(); got != quantumPanelUnitName {
		t.Fatalf("no units: got %q, want %q", got, quantumPanelUnitName)
	}
	stubPanelUnits(t, legacyPanelUnit)
	if got := resolvePanelUnit(); got != legacyPanelUnitName {
		t.Fatalf("legacy only: got %q, want %q", got, legacyPanelUnitName)
	}
	stubPanelUnits(t, quantumPanelUnit, legacyPanelUnit)
	if got := resolvePanelUnit(); got != quantumPanelUnitName {
		t.Fatalf("both: got %q, want %q (quantum must win)", got, quantumPanelUnitName)
	}
}

// TestResolveDefaultConfigDir pins the live-state migration order:
// quantum-panel dir first, legacy gre-panel in place second, quantum for
// a fresh host. The legacy dir is never shadowed by a new empty dir.
func TestResolveDefaultConfigDir(t *testing.T) {
	oldStat := defaultConfigDirStat
	t.Cleanup(func() { defaultConfigDirStat = oldStat })

	cases := []struct {
		name   string
		exists map[string]bool
		want   string
	}{
		{"neither (fresh)", map[string]bool{}, quantumConfigDir},
		{"legacy only (pre-migration host reads legacy in place)", map[string]bool{legacyConfigDir: true}, legacyConfigDir},
		{"quantum only", map[string]bool{quantumConfigDir: true}, quantumConfigDir},
		{"both (quantum wins)", map[string]bool{quantumConfigDir: true, legacyConfigDir: true}, quantumConfigDir},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			exists := tc.exists
			defaultConfigDirStat = func(path string) bool { return exists[path] }
			if got := resolveDefaultConfigDir(); got != tc.want {
				t.Fatalf("got %q, want %q", got, tc.want)
			}
		})
	}
}

// TestEnvPanelConfigDirCanonicalWins pins QUANTUM_PANEL_DIR > GRE_PANEL_DIR.
func TestEnvPanelConfigDirCanonicalWins(t *testing.T) {
	t.Setenv("QUANTUM_PANEL_DIR", "/etc/quantum-panel")
	t.Setenv("GRE_PANEL_DIR", "/etc/gre-panel")
	if got := envPanelConfigDir(); got != "/etc/quantum-panel" {
		t.Fatalf("envPanelConfigDir = %q, want canonical", got)
	}
	t.Setenv("QUANTUM_PANEL_DIR", "")
	if got := envPanelConfigDir(); got != "/etc/gre-panel" {
		t.Fatalf("envPanelConfigDir legacy fallback = %q, want /etc/gre-panel", got)
	}
}

// TestRestartPanelUnitUsesResolvedName: access restart goes through the
// resolver (runSystemctl is stubbed by TestMain to a no-op recorder via
// accessRestarter seam tests elsewhere; here we pin resolve+call shape by
// swapping runSystemctl).
func TestRestartPanelUnitUsesResolvedName(t *testing.T) {
	stubPanelUnits(t, legacyPanelUnit)
	oldRun := runSystemctl
	var got []string
	runSystemctl = func(args ...string) error {
		got = append([]string{}, args...)
		return nil
	}
	t.Cleanup(func() { runSystemctl = oldRun })
	if err := restartPanelUnit(); err != nil {
		t.Fatal(err)
	}
	if strings.Join(got, " ") != "restart gre-panel" {
		t.Fatalf("legacy host restart = %v, want [restart gre-panel]", got)
	}

	stubPanelUnits(t, quantumPanelUnit, legacyPanelUnit)
	got = nil
	if err := restartPanelUnit(); err != nil {
		t.Fatal(err)
	}
	if strings.Join(got, " ") != "restart quantum-panel" {
		t.Fatalf("migrated host restart = %v, want [restart quantum-panel]", got)
	}
}
