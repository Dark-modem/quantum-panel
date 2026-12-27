# ui_screenshots.py — phase 1 visual-acceptance screenshots, wave 1.
#
# Matrix A from docs/design/screenshot-execution-pack.md §1/§6:
# populated core of the six sections x {1440, 375} x {dark, light}
# x {fa-RTL, en} = 48 shots. Blocked states (pack §5) are wave 2 and
# are NOT shot here; nothing blocked is silently skipped — the report
# lists them as blocked with their owner.
#
# Runs like tests/ui_smoke.py: inside the pinned official container
# mcr.microsoft.com/playwright/python:v1.49.0-jammy (digest recorded in
# the PR), panel on http://127.0.0.1:8000 (localhost only), REAL data
# seeded through the mesh REST API. No secrets, no production access.
# Images are written to $SHOTS_DIR (default /shots) and are NOT
# committed to the repo; a JSON report is printed and saved beside
# them as wave1-report.json.
#
# Usage:
#   python ui_screenshots.py            # full wave-1 run (48 shots)
#   python ui_screenshots.py --dry-run  # print matrix + names, no panel
#
# Per-shot automated checks (pack §4 subset that is machine-checkable):
#   1. no horizontal page scroll (scrollWidth <= clientWidth + 1)
#   4. fa shots are dir=rtl, en shots dir=ltr
#   6. no visible text below 12px in the section (sampled elements)
# Criteria 2/3/5/7 (tokens, state honesty, disabled reasons, visual
# diff) stay human/QA checks on the images; the report says so.

import argparse
import json
import os
import sys
import time

BASE = os.environ.get("PANEL_BASE", "http://127.0.0.1:8000/ui")
USER = os.environ.get("PANEL_USER", "admin")
PASS = os.environ.get("PANEL_PASS", "ui-secret-123")
SHOTS_DIR = os.environ.get("SHOTS_DIR", "/shots")

# section -> nav data-tab (agents/tunnels are injected by meshtabs.js)
SECTIONS = {
    "dashboard": "dashboard",
    "agents": "magt",
    "topologies": "tunnel",
    "tunnels": "mtun",
    "cores": "cores",
    "benchmark": "benchmark",
}
WIDTHS = {1440: 900, 375: 812}  # pack §3 viewport heights
THEMES = ["dark", "light"]
LANGS = ["fa", "en"]

# pack §5 blocked states: reported, never shot in wave 1
BLOCKED = [
    {"shots": "dashboard chart-empty/chart-error", "blocker": "G4", "owner": "Frontend #1"},
    {"shots": "dashboard KPI error+Retry", "blocker": "G3", "owner": "Frontend #1"},
    {"shots": "agents modal/wizard, stacked 375", "blocker": "A1/A3", "owner": "Frontend #1"},
    {"shots": "topologies graph scroll/height/tokens", "blocker": "T1", "owner": "Frontend #1"},
    {"shots": "tunnels stacked, single-surface", "blocker": "U1/U2", "owner": "Frontend #1"},
    {"shots": "benchmark results/unmeasured, 375", "blocker": "B1", "owner": "Frontend #1"},
]


def matrix():
    """48 wave-1 shots: (section, width, theme, lang, filename)."""
    out = []
    for section in SECTIONS:
        for width in WIDTHS:
            for theme in THEMES:
                for lang in LANGS:
                    name = f"{section}-populated-{width}-{theme}-{lang}.png"
                    out.append((section, width, theme, lang, name))
    return out


def seed(page):
    """Real fixture via mesh REST, same pattern as ui_smoke.py."""
    def mesh(method, path, body=None):
        tok = page.evaluate(
            "() => (document.cookie.match(/(?:^|; )gre_csrf=([^;]+)/)||[])[1] || ''")
        headers = {"X-CSRF-Token": tok} if tok else {}
        return page.evaluate(
            """async ([method, path, body, hdr]) => {
                const r = await fetch('/ui/api/mesh/' + path, {
                    method, headers: {...hdr, 'Content-Type': 'application/json'},
                    body: body === null ? undefined : JSON.stringify(body)});
                return {status: r.status, body: await r.json().catch(() => ({}))};
            }""", [method, path, body, headers])

    for name, kind, coef in [("drak", "iran", 1.0), ("chekavak", "iran", 1.5),
                             ("hetzner", "foreign", 1.0)]:
        r = mesh("POST", "datacenters",
                 {"name": name, "kind": kind, "price_coefficient": coef})
        assert r["status"] < 300, f"dc {name}: {r}"
    dcs = {d["name"]: d["id"] for d in mesh("GET", "datacenters")["body"]["datacenters"]}
    for name, role, dc, addr in [("ir-1", "iran", "drak", "10.0.0.1"),
                                 ("ir-2", "iran", "drak", "10.0.0.2"),
                                 ("hz-1", "foreign", "hetzner", "195.201.0.1"),
                                 ("hz-2", "foreign", "hetzner", "195.201.0.2")]:
        r = mesh("POST", "servers", {"name": name, "role": role,
                                     "datacenter_id": dcs[dc], "address": addr})
        assert r["status"] < 300, f"server {name}: {r}"
    servers = {s["name"]: s["id"] for s in mesh("GET", "servers")["body"]["servers"]}
    r = mesh("POST", "topologies/generate", {
        "name": "drak-hz",
        "iran_servers": [servers["ir-1"], servers["ir-2"]],
        "foreign_servers": [servers["hz-1"], servers["hz-2"]],
        "tunnels_per_pair": 3, "engines": ["matrix"] * 3, "enabled": True})
    assert r["status"] < 300, f"generate: {r}"
    return {"datacenters": 3, "servers": 4,
            "tunnels": len(r["body"].get("tunnels", []))}


def shot_checks(page, lang):
    """Machine-checkable pack §4 criteria 1, 4, 6."""
    return page.evaluate(
        """(lang) => {
            const de = document.documentElement;
            const small = [];
            document.querySelectorAll('body *').forEach(el => {
                if (small.length >= 5 || !el.children.length === false) return;
                const t = (el.textContent || '').trim();
                if (!t || el.children.length) return;
                const cs = getComputedStyle(el);
                const r = el.getBoundingClientRect();
                if (cs.visibility === 'hidden' || cs.display === 'none' ||
                    r.width === 0 || r.height === 0) return;
                if (parseFloat(cs.fontSize) < 12)
                    small.push(el.tagName + ':' + cs.fontSize + ':' + t.slice(0, 24));
            });
            return {
                no_h_scroll: de.scrollWidth <= de.clientWidth + 1,
                overflow_px: de.scrollWidth - de.clientWidth,
                dir_ok: de.dir === (lang === 'fa' ? 'rtl' : 'ltr'),
                dir: de.dir,
                text_min_12px: small.length === 0,
                small_text: small,
            };
        }""", lang)


def run():
    from playwright.sync_api import sync_playwright

    os.makedirs(SHOTS_DIR, exist_ok=True)
    results, errors = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--no-sandbox"])
        # login + seed once, reuse storage state per context
        ctx = browser.new_context(viewport={"width": 1440, "height": 900},
                                  locale="en-US")
        page = ctx.new_page()
        page.goto(BASE + "/", wait_until="networkidle", timeout=30000)
        page.fill("#u", USER)
        page.fill("#p", PASS)
        page.click("#loginBtn")
        page.wait_for_selector("#app:not(.hidden)", timeout=15000)
        fixture = seed(page)
        state = ctx.storage_state()
        ctx.close()

        for section, width, theme, lang, name in matrix():
            try:
                c = browser.new_context(
                    viewport={"width": width, "height": WIDTHS[width]},
                    device_scale_factor=1,
                    locale="fa-IR" if lang == "fa" else "en-US",
                    reduced_motion="reduce",
                    storage_state=state)
                c.add_init_script(
                    f"localStorage.setItem('gre_theme','{theme}');"
                    f"localStorage.setItem('quantum_lang','{lang}');")
                p = c.new_page()
                p.on("pageerror", lambda e, n=name: errors.append(f"{n}: {e}"))
                p.goto(BASE + "/", wait_until="networkidle", timeout=30000)
                p.wait_for_selector("#app:not(.hidden)", timeout=15000)
                tab = SECTIONS[section]
                if tab != "dashboard":
                    p.click(f'button[data-tab="{tab}"]', timeout=10000)
                p.wait_for_load_state("networkidle", timeout=15000)
                p.wait_for_timeout(300)  # pack §3 settle
                checks = shot_checks(p, lang)
                p.screenshot(path=os.path.join(SHOTS_DIR, name))
                ok = checks["no_h_scroll"] and checks["dir_ok"] \
                    and checks["text_min_12px"]
                results.append({"file": name, "section": section,
                                "width": width, "theme": theme, "lang": lang,
                                "checks": checks, "pass": ok})
                c.close()
            except Exception as exc:  # honest per-shot failure, keep going
                results.append({"file": name, "section": section,
                                "width": width, "theme": theme, "lang": lang,
                                "pass": False, "error": str(exc)[:300]})
        browser.close()

    report = {
        "wave": 1, "matrix": "A populated core (pack §1)",
        "fixture": fixture, "shots_taken": sum(1 for r in results
                                              if "error" not in r),
        "shots_expected": len(matrix()),
        "passed": sum(1 for r in results if r["pass"]),
        "failed": [r["file"] for r in results if not r["pass"]],
        "blocked_not_shot": BLOCKED,
        "human_checks_pending": "pack §4 criteria 2/3/5/7 (tokens, state "
                                "honesty, disabled reasons, visual diff) "
                                "are QA/UI-UX checks on the images",
        "page_errors": errors, "results": results,
    }
    with open(os.path.join(SHOTS_DIR, "wave1-report.json"), "w") as fh:
        json.dump(report, fh, indent=2)
    print(json.dumps({k: report[k] for k in
                      ("shots_taken", "shots_expected", "passed", "failed",
                       "blocked_not_shot")}, indent=2))
    return 0 if report["shots_taken"] == report["shots_expected"] else 1


def main():
    ap = argparse.ArgumentParser(
        description="Phase 1 wave-1 screenshots: matrix A, 48 populated shots")
    ap.add_argument("--dry-run", action="store_true",
                    help="print the 48-shot matrix and exit (no panel)")
    args = ap.parse_args()
    if args.dry_run:
        shots = matrix()
        for *_, name in shots:
            print(name)
        print(f"total: {len(shots)} shots, blocked states reported: "
              f"{len(BLOCKED)}")
        assert len(shots) == 48 and len({s[4] for s in shots}) == 48
        return 0
    return run()


if __name__ == "__main__":
    sys.exit(main())
