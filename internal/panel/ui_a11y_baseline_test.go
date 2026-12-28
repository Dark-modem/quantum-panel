package panel

import (
	"strings"
	"testing"
)

// Phase 1 QA accessibility baseline: keyboard focus must stay visible in
// both themes and both languages. The ring is an outline (not only a
// shadow, which high-contrast modes suppress) driven by --ent-focus.
func TestUIFocusVisibleRing(t *testing.T) {
	base := readUI(t, "base.css")
	for _, want := range []string{
		":focus-visible {",
		"outline: 2px solid var(--ent-focus);",
		"outline-offset: 2px;",
	} {
		if !strings.Contains(base, want) {
			t.Errorf("base.css focus ring missing %q", want)
		}
	}
	if !strings.Contains(readUI(t, "tokens.css"), "--ent-focus: var(--ac);") {
		t.Error("tokens.css must define --ent-focus from the accent token")
	}
}

// Phase 1 QA accessibility baseline: a system reduced-motion request
// stops animation and smooth scrolling panel-wide, not per component.
func TestUIReducedMotionGuard(t *testing.T) {
	base := readUI(t, "base.css")
	for _, want := range []string{
		"@media (prefers-reduced-motion: reduce) {",
		"animation-duration: .01ms !important;",
		"animation-iteration-count: 1 !important;",
		"transition-duration: .01ms !important;",
		"scroll-behavior: auto !important;",
	} {
		if !strings.Contains(base, want) {
			t.Errorf("base.css reduced-motion guard missing %q", want)
		}
	}
}

// Phase 1 QA accessibility baseline: coarse pointers and narrow
// viewports get the 44px touch target from the token, while dense
// desktop controls keep the 32px icon size.
func TestUITouchTargetBaseline(t *testing.T) {
	tokens := readUI(t, "tokens.css")
	for _, want := range []string{"--ctl-icon: 32px;", "--ctl-touch: 44px;"} {
		if !strings.Contains(tokens, want) {
			t.Errorf("tokens.css control size missing %q", want)
		}
	}
	base := readUI(t, "base.css")
	for _, want := range []string{
		"@media (pointer: coarse), (max-width: 640px) {",
		"min-height: var(--ctl-touch); min-width: var(--ctl-touch);",
		"--ctl-h: var(--ctl-touch); --ctl-icon: var(--ctl-touch);",
	} {
		if !strings.Contains(base, want) {
			t.Errorf("base.css touch target rule missing %q", want)
		}
	}
}
