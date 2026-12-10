package panel

// service_unit.go — the panel service identity (owner order 2026-12-11):
// the product/service name is quantum-panel; "gre" is a tunnel technology,
// never the product name. Units written by the installer are
// quantum-panel.service. Hosts an older build installed still run
// gre-panel.service — resolvePanelUnit() prefers the new name and falls
// back to the legacy one so those hosts keep working (access restart,
// backup guard, update restart) until the installer migrates them.

import (
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

// Canonical + legacy panel unit names (without .service in resolve
// results; systemctl accepts both forms).
const (
	quantumPanelUnitName = "quantum-panel"
	quantumPanelUnit     = "quantum-panel.service"
	legacyPanelUnitName  = "gre-panel"
	legacyPanelUnit      = "gre-panel.service"
	legacyConfigDir      = "/etc/gre-panel"
	quantumConfigDir     = "/etc/quantum-panel"
	panelUnitDirDefault  = "/etc/systemd/system"
)

// panelUnitDir is the seam tests point at a temp dir (mirrors
// engineUnitDir's role for this resolver).
var panelUnitDir = panelUnitDirDefault

// panelUnitFileExists reports whether a unit file exists by name.
// Test seam: replace resolvePanelUnitFileExists in tests.
var panelUnitFileExists = func(name string) bool {
	_, err := os.Stat(filepath.Join(panelUnitDir, name))
	return err == nil
}

// resolvePanelUnit returns the panel unit name (without suffix) this host
// actually runs under: quantum-panel first, then the legacy gre-panel,
// else the canonical quantum-panel (a fresh install's unit).
func resolvePanelUnit() string {
	if panelUnitFileExists(quantumPanelUnit) {
		return quantumPanelUnitName
	}
	if panelUnitFileExists(legacyPanelUnit) {
		return legacyPanelUnitName
	}
	return quantumPanelUnitName
}

// runSystemctlUnitFileExists is how resolver tests fake unit presence
// without touching the real /etc/systemd/system (see panel package tests).

// restartPanelUnit restarts the panel through the resolved unit, so a
// not-yet-migrated host (gre-panel.service) still restarts and a migrated
// one (quantum-panel.service) restarts under its new name.
func restartPanelUnit() error {
	return runSystemctl("restart", resolvePanelUnit())
}

// envPanelConfigDir returns the config-dir override from the environment:
// canonical QUANTUM_PANEL_DIR wins, legacy GRE_PANEL_DIR still honored
// (old units and operator scripts export only the old name). Empty when
// neither is set — configDir then keeps its resolved default (see
// resolveDefaultConfigDir) and any legacy-dir migration has already run.
func envPanelConfigDir() string {
	if v := strings.TrimSpace(os.Getenv("QUANTUM_PANEL_DIR")); v != "" {
		return v
	}
	return os.Getenv("GRE_PANEL_DIR")
}

// applyEnvPanelConfigDir scopes configDir from the environment when set.
// Every CLI entry that historically read GRE_PANEL_DIR funnels through
// here, so old and new units both keep working.
func applyEnvPanelConfigDir() {
	if v := envPanelConfigDir(); v != "" {
		configDir = v
	}
}

// resolveDefaultConfigDir picks the default config dir when no env
// override is set: /etc/quantum-panel when it exists, else the legacy
// /etc/gre-panel when it exists (pre-migration host — read legacy in
// place, never shadow it with an empty new dir), else /etc/quantum-panel
// (fresh install). Test seam: defaultConfigDirStat.
var defaultConfigDirStat = func(path string) bool {
	fi, err := os.Stat(path)
	return err == nil && fi.IsDir()
}

func resolveDefaultConfigDir() string {
	if defaultConfigDirStat(quantumConfigDir) {
		return quantumConfigDir
	}
	if defaultConfigDirStat(legacyConfigDir) {
		return legacyConfigDir
	}
	return quantumConfigDir
}

// consumerEnvPanel returns the environment handed to child processes:
// both names (readers prefer QUANTUM_*), so an old binary downstream
// still finds its dir. GRE_SKIP_PANEL stays (installer scripts read it).
func consumerEnvPanel() []string {
	return []string{
		"QUANTUM_PANEL_DIR=" + configDir,
		"GRE_PANEL_DIR=" + configDir,
	}
}

// panelUnitIsActive reports whether the resolved panel unit is active.
// Used by the backup/restore running-panel guard (panelRunning).
func panelUnitIsActive() bool {
	if _, err := exec.LookPath("systemctl"); err != nil {
		return false
	}
	return exec.Command("systemctl", "is-active", "--quiet", resolvePanelUnit()).Run() == nil
}
