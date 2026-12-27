package panel

import (
	"regexp"
	"strings"
	"testing"
)

// Phase 1 QA baseline: the Persian RTL / English LTR hooks must stay wired
// in both places that set them — the pre-paint bootstrap in index.html
// (so RTL never flashes LTR) and setLanguage() in app.js (the runtime
// switch). Both must agree: fa -> rtl, anything else -> ltr, with the
// choice persisted under the same quantum_lang key.
func TestUILanguageDirectionHooks(t *testing.T) {
	html := readUI(t, "index.html")
	for _, want := range []string{
		`<html lang="en"`,
		`lsGet('quantum_lang') || 'en'`,
		"document.documentElement.lang = l;",
		"document.documentElement.dir = l === 'fa' ? 'rtl' : 'ltr';",
	} {
		if !strings.Contains(html, want) {
			t.Errorf("index.html language bootstrap missing %q", want)
		}
	}

	js := readUI(t, "app.js")
	for _, want := range []string{
		"const next = (lang === 'fa') ? 'fa' : 'en';",
		"localStorage.setItem('quantum_lang', next);",
		"document.documentElement.setAttribute('dir', currentLang === 'fa' ? 'rtl' : 'ltr');",
		"document.documentElement.setAttribute('lang', currentLang);",
		"document.body.classList.toggle('is-rtl', currentLang === 'fa');",
		"setLanguage(lsGet('quantum_lang') || 'en', true);",
	} {
		if !strings.Contains(js, want) {
			t.Errorf("app.js language switch missing %q", want)
		}
	}
}

// Phase 1 QA baseline: the light/dark hooks must stay wired end to end —
// tokens.css defines both themes under data-t, the pre-paint bootstrap and
// setTheme() set data-t on <html> and <body>, the choice persists under
// gre_theme, and with no saved choice the system appearance decides.
func TestUIThemeHooks(t *testing.T) {
	tokens := readUI(t, "tokens.css")
	dark := themeBlock(t, tokens, `body[data-t="dark"], body {`)
	light := themeBlock(t, tokens, `:root[data-t="light"], body[data-t="light"] {`)
	for _, tc := range []struct {
		name  string
		block string
		want  []string
	}{
		{"dark", dark, []string{"color-scheme: dark;", "--bg: #09090b;", "--tx: #f4f4f5;"}},
		{"light", light, []string{"color-scheme: light;", "--bg: #f2f2f2;", "--tx: #18181b;"}},
	} {
		for _, want := range tc.want {
			if !strings.Contains(tc.block, want) {
				t.Errorf("tokens.css %s theme missing %q", tc.name, want)
			}
		}
	}
	if dark == light {
		t.Error("dark and light theme blocks must differ")
	}

	html := readUI(t, "index.html")
	for _, want := range []string{
		"lsGet('gre_theme')",
		"matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'",
		"document.documentElement.dataset.t = t;",
		"document.body.dataset.t = t;",
	} {
		if !strings.Contains(html, want) {
			t.Errorf("index.html theme bootstrap missing %q", want)
		}
	}

	js := readUI(t, "app.js")
	for _, want := range []string{
		"document.documentElement.dataset.t = t; document.body.dataset.t = t;",
		"localStorage.setItem('gre_theme', t);",
		"matchMedia('(prefers-color-scheme: light)')",
		"setTheme(savedTheme() || (sysLight && sysLight.matches ? 'light' : 'dark'), false);",
	} {
		if !strings.Contains(js, want) {
			t.Errorf("app.js theme switch missing %q", want)
		}
	}
}

// themeBlock returns the CSS rule block that starts with selector, so a
// token can be asserted inside its own theme instead of anywhere in the
// file (a light value leaking into the dark block would still pass a
// whole-file substring check).
func themeBlock(t *testing.T, css, selector string) string {
	t.Helper()
	start := strings.Index(css, selector)
	if start < 0 {
		t.Fatalf("tokens.css missing theme selector %q", selector)
	}
	rest := css[start:]
	end := regexp.MustCompile(`(?m)^\}`).FindStringIndex(rest)
	if end == nil {
		t.Fatalf("tokens.css theme block %q is not closed", selector)
	}
	return rest[:end[1]]
}
