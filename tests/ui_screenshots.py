# ui_screenshots.py — phase 1 visual-acceptance screenshots.
#
# Matrices from docs/design/screenshot-execution-pack.md §1:
#   A core    populated x {1440,375} x {dark,light} x {fa-RTL,en} = 48
#   B states  {empty,error,loading} x {1440-dark-fa,375-light-en}  = 36
#   C extras  section-specific states (pack §2), 1440-dark-fa
#             unless noted                                          = 12
#   D sampled populated x {1024,768} x dark x fa (release only)    = 12
#   E drawer  agents agent-detail drawer (DD1) 1440-dark-fa        =  1
# Total defined matrix = 109. Default run = A+B+C+E (97); D behind
# --include-d. Blocked shots (pack §5) are never silently skipped:
# the JSON report lists each with blocker + owner, status "blocked".
#
# Fixtures (pack §2): populated/extras use REAL data seeded through
# the mesh REST API like tests/ui_smoke.py; empty shots run BEFORE
# seeding on the fresh panel (real empty state, no DOM edits);
# error shots cut the backing API by route interception (HTTP 500);
# loading shots delay API responses so the real skeleton renders.
# A hand-added class or DOM edit would invalidate a shot.
#
# Runs inside the pinned official container
# mcr.microsoft.com/playwright/python:v1.49.0-jammy, panel on
# http://127.0.0.1:8000 (localhost only). No secrets, no production
# access. Images go to $SHOTS_DIR (default /shots), are NOT committed;
# report saved beside them as screenshots-report.json.
#
# Usage:
#   python ui_screenshots.py              # A+B+C+E run (97 defined)
#   python ui_screenshots.py --include-d  # + D sampled (109)
#   python ui_screenshots.py --matrix B   # one tier only
#   python ui_screenshots.py --dry-run    # print 109 matrix, no panel
#   python ui_screenshots.py --self-test  # matrix logic assertions
#
# Per-shot automated checks (pack §4 machine-checkable subset):
# 1 no horizontal page scroll, 4 fa=rtl/en=ltr, 6 no text <12px.
# Criteria 2/3/5/7 stay human/QA checks; the report says so.

import argparse
import json
import os
import re
import sys
import time

BASE = os.environ.get("PANEL_BASE", "http://127.0.0.1:8000/ui")
USER = os.environ.get("PANEL_USER", "admin")
PASS = os.environ.get("PANEL_PASS", "ui-secret-123")
SHOTS_DIR = os.environ.get("SHOTS_DIR", "/shots")

SECTIONS = {
    "dashboard": "dashboard",
    "agents": "magt",
    "topologies": "tunnel",
    "tunnels": "mtun",
    "cores": "cores",
    "benchmark": "benchmark",
}
WIDTHS = {1440: 900, 1024: 900, 768: 1024, 375: 812}  # pack §3
THEMES = ["dark", "light"]
LANGS = ["fa", "en"]

# C extras per pack §2: (section, slug, width); 1440-dark-fa unless noted
EXTRAS = [
    ("dashboard", "chart-empty", 1440),
    ("dashboard", "chart-error", 1440),
    ("agents", "wizard", 1440),
    ("agents", "delete-confirm", 1440),
    ("topologies", "graph-selected", 1440),
    ("topologies", "wizard", 1440),
    ("tunnels", "disabled-reason", 375),
    ("tunnels", "row-spinner", 1440),
    ("cores", "installing", 1440),
    ("cores", "checker-fail", 1440),
    ("benchmark", "results", 1440),
    ("benchmark", "summary", 1440),
]

# pack §5 blocked shots: (section, state-or-slug) -> (blocker, owner).
# Reported in JSON, not shot, until the fixing PR lands (wave 2).
BLOCKED = {
    ("agents", "delete-confirm"): ("A1", "Frontend #1"),
    ("topologies", "graph-selected"): ("T1", "Frontend #1"),
    ("topologies", "error"): ("T4", "Frontend #1"),
    ("tunnels", "disabled-reason"): ("U4", "Frontend #1"),
    ("cores", "installing"): ("C4 verification", "Frontend #1"),
    ("cores", "checker-fail"): ("C4 verification", "Frontend #1"),
    ("benchmark", "results"): ("B1", "Frontend #1"),
    ("benchmark", "summary"): ("B1", "Frontend #1"),
}


def _shot(tier, section, state, width, theme, lang, fixture):
    name = f"{section}-{state}-{width}-{theme}-{lang}.png"
    blocked = BLOCKED.get((section, state))
    return {"tier": tier, "section": section, "state": state,
            "width": width, "theme": theme, "lang": lang, "file": name,
            "fixture": fixture,
            "blocked": ({"blocker": blocked[0], "owner": blocked[1]}
                        if blocked else None)}


def matrix(tiers="ABCDE"):
    """Defined shots for the given tiers (A=48, B=36, C=12, D=12)."""
    out = []
    if "A" in tiers:
        for section in SECTIONS:
            for width in (1440, 375):
                for theme in THEMES:
                    for lang in LANGS:
                        out.append(_shot("A", section, "populated", width,
                                         theme, lang, "seeded"))
    if "B" in tiers:
        for section in SECTIONS:
            for state, fixture in (("empty", "fresh-panel"),
                                   ("error", "api-500-intercept"),
                                   ("loading", "api-delay-intercept")):
                for width, theme, lang in ((1440, "dark", "fa"),
                                           (375, "light", "en")):
                    out.append(_shot("B", section, state, width, theme,
                                     lang, fixture))
    if "C" in tiers:
        for section, slug, width in EXTRAS:
            out.append(_shot("C", section, slug, width, "dark", "fa",
                             "seeded+action"))
    if "D" in tiers:
        for section in SECTIONS:
            for width in (1024, 768):
                out.append(_shot("D", section, "populated", width,
                                 "dark", "fa", "seeded"))
    if "E" in tiers:
        # pack §1 tier E: the DD1 drawer shot, agents only. Filename is
        # the pack §3 defined name, not the generic section-state form.
        shot = _shot("E", "agents", "agent-detail-drawer", 1440,
                     "dark", "fa", "seeded+action")
        out.append(shot)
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
    tunnels = len(r["body"].get("tunnels", []))
    # Mint pending agents through the real token API so the agents
    # list/drawer shots have real rows ([data-agd] trigger). Without
    # this the seeded panel has servers but zero agents and the
    # drawer shot can never find its trigger (TW-QA-151 failed).
    agents = 0
    for label, role, dc, country in [
            ("ir-1", "iran", "drak", ""), ("ir-2", "iran", "chekavak", ""),
            ("hz-1", "foreign", "hetzner", "DE"),
            ("hz-2", "foreign", "hetzner", "NL")]:
        r = page.evaluate(
            """async ([label, role, dc, country]) => {
                const tok = (document.cookie.match(
                    /(?:^|; )gre_csrf=([^;]+)/) || [])[1] || '';
                const resp = await fetch('/ui/api/agents/tokens', {
                    method: 'POST',
                    headers: {'X-CSRF-Token': tok,
                              'Content-Type': 'application/json'},
                    body: JSON.stringify({role, label, expires_days: 365,
                                          country, datacenter: dc})});
                return resp.status;
            }""", [label, role, dc, country])
        if r < 300:
            agents += 1
    return {"datacenters": 3, "servers": 4, "agents_minted": agents,
            "tunnels": tunnels}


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



# C-extra actions: best-effort real UI interaction on seeded data.
# A missing control is an honest per-shot failure (status "failed"
# with reason + owner UI/UX), never a faked or skipped shot.
EXTRA_ACTIONS = {
    ("topologies", "wizard"): r"create|new|افزودن|ایجاد|جدید",
    ("tunnels", "row-spinner"): r"start|stop|شروع|توقف",
}
# Stable-selector actions (no text matching): agents wizard opens from
# #mtbNewAgent; the drawer opens from the first agent row [data-agd].
SELECTOR_ACTIONS = {
    ("agents", "wizard"): "#mtbNewAgent",
    ("agents", "agent-detail-drawer"): "[data-agd]",
}


def extra_action(page, shot):
    if (shot["section"], shot["state"]) == ("agents", "wizard"):
        # pack §2 requires add-wizard STEP 2, not the name step:
        # fill the name, advance, wait for page 2 to be visible.
        page.click("#mtbNewAgent", timeout=10000)
        page.fill("#mtbAgentLabel", "screenshot-agent")
        page.click("#mtbWizNext", timeout=10000)
        page.wait_for_selector(
            '#mtbAgentModal .mtb-wpage[data-pg="2"]:not([hidden])',
            timeout=10000)
        page.wait_for_timeout(300)
        return
    if (shot["section"], shot["state"]) in (
            ("dashboard", "chart-empty"), ("dashboard", "chart-error")):
        # route intercept was installed in take_shot; just wait for
        # the real chart state surface inside #mtrChart.
        wait_for_state(page, shot)
        page.wait_for_timeout(300)
        return
    selector = SELECTOR_ACTIONS.get((shot["section"], shot["state"]))
    if selector:
        page.click(selector, timeout=10000)
        wait_for_state(page, shot)
        page.wait_for_timeout(300)  # pack §3 settle
        return
    pattern = EXTRA_ACTIONS.get((shot["section"], shot["state"]))
    if pattern is None:
        raise RuntimeError(
            f"no action defined for {shot['section']}/{shot['state']}; "
            "owner UI/UX to add before this shot can pass")
    btn = page.get_by_role("button", name=re.compile(pattern, re.I)).first
    btn.click(timeout=5000)
    page.wait_for_timeout(600)


# Stable state selectors (Frontend #1 sections): a shot waits, bounded,
# for the real state surface instead of a fixed sleep alone. A missing
# selector is an honest failed shot, never a faked one.
STATE_SELECTORS = {
    ("dashboard", "loading"): "#dashGrid.dash-loading",
    ("dashboard", "chart-empty"): "#mtrChart .ent-empty",
    ("dashboard", "chart-error"): "#mtrChart .ent-error",
    ("dashboard", "error"): "#dashError:not([hidden]) .ent-error",
    ("dashboard", "empty"): "#dashError:not([hidden]) .ent-empty, .ent-empty",
    ("agents", "loading"): "#tab-magt .ent-skel",
    ("agents", "error"): "#tab-magt .ent-error",
    ("agents", "empty"): "#tab-magt .ent-empty",
    ("agents", "agent-detail-drawer"): "#mtbAgtDrawer:not([hidden]) .ent-drawer",
    ("agents", "wizard"):
        '#mtbAgentModal .mtb-wpage[data-pg="2"]:not([hidden])',
    ("topologies", "loading"): "#tab-tunnel .ent-skel",
    ("tunnels", "loading"): "#tab-mtun .ent-skel",
    ("cores", "loading"): "#tab-cores .ent-skel",
    ("benchmark", "loading"): "#tab-benchmark .ent-skel",
}


def wait_for_state(page, shot, timeout=10000):
    selector = STATE_SELECTORS.get((shot["section"], shot["state"]))
    if selector:
        page.wait_for_selector(selector, timeout=timeout)


def open_section(page, section):
    tab = SECTIONS[section]
    if tab != "dashboard":
        page.click(f'button[data-tab="{tab}"]', timeout=10000)


def take_shot(browser, state, shot, errors, intercept=None):
    """One shot in a fresh context. intercept: None|'error'|'loading'."""
    c = browser.new_context(
        viewport={"width": shot["width"], "height": WIDTHS[shot["width"]]},
        device_scale_factor=1,
        locale="fa-IR" if shot["lang"] == "fa" else "en-US",
        reduced_motion="reduce", storage_state=state)
    c.add_init_script(
        f"localStorage.setItem('gre_theme','{shot['theme']}');"
        f"localStorage.setItem('quantum_lang','{shot['lang']}');")
    p = c.new_page()
    p.on("pageerror",
         lambda e, n=shot["file"]: errors.append(f"{n}: {e}"))
    try:
        if intercept == "error":
            # backend cut: every panel API call fails with HTTP 500
            p.route("**/ui/api/**", lambda r: r.fulfill(
                status=500, content_type="application/json",
                body='{"error":"screenshot fixture: backend cut"}'))
        elif intercept == "loading":
            # Delayed DATA responses so the real skeleton renders
            # (pack §2). Boot/session endpoints must NOT be delayed:
            # delaying /api/status keeps #app hidden behind the login
            # surface and the shot shows no skeleton at all
            # (TW-QA-151: every taken loading shot rejected).
            def delay(route):
                if any(k in route.request.url for k in
                       ("/api/status", "/api/login", "/api/version")):
                    route.continue_()
                    return
                time.sleep(12)
                route.continue_()
            p.route("**/ui/api/**", delay)
        if (shot["section"], shot["state"]) == ("dashboard", "chart-empty"):
            p.route("**/ui/api/ui/traffic-series**", lambda r: r.fulfill(
                status=200, content_type="application/json",
                body='{"points":[]}'))
        elif (shot["section"], shot["state"]) == ("dashboard", "chart-error"):
            p.route("**/ui/api/ui/traffic-series**", lambda r: r.fulfill(
                status=500, content_type="application/json",
                body='{"error":"screenshot fixture: chart cut"}'))
        p.goto(BASE + "/", wait_until="commit", timeout=30000)
        if intercept == "loading":
            p.wait_for_selector("#app:not(.hidden)", timeout=15000)
            open_section(p, shot["section"])
            # bounded wait for the real skeleton surface, then shoot
            # while the delayed data request is still pending
            wait_for_state(p, shot)
            p.wait_for_timeout(300)
        else:
            p.wait_for_selector("#app:not(.hidden)", timeout=15000)
            open_section(p, shot["section"])
            if shot["tier"] in "CE":
                extra_action(p, shot)
            elif shot["state"] in ("empty", "error"):
                wait_for_state(p, shot)
            p.wait_for_load_state("networkidle", timeout=15000)
            p.wait_for_timeout(300)  # pack §3 settle
        checks = shot_checks(p, shot["lang"])
        p.screenshot(path=os.path.join(SHOTS_DIR, shot["file"]))
        ok = (checks["no_h_scroll"] and checks["dir_ok"]
              and checks["text_min_12px"])
        return {**shot, "status": "taken", "checks": checks, "pass": ok}
    except Exception as exc:  # honest failure, keep going
        return {**shot, "status": "failed", "pass": False,
                "error": str(exc)[:300], "owner": "UI/UX"}
    finally:
        c.close()


def run(tiers):
    from playwright.sync_api import sync_playwright

    os.makedirs(SHOTS_DIR, exist_ok=True)
    shots = matrix(tiers)
    results, errors = [], []
    # blocked first-class entries: reported with owner, not shot
    for s in shots:
        if s["blocked"]:
            results.append({**s, "status": "blocked", "pass": False})
    todo = [s for s in shots if not s["blocked"]]
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--no-sandbox"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 900},
                                  locale="en-US")
        page = ctx.new_page()
        page.goto(BASE + "/", wait_until="networkidle", timeout=30000)
        page.fill("#u", USER)
        page.fill("#p", PASS)
        page.click("#loginBtn")
        page.wait_for_selector("#app:not(.hidden)", timeout=15000)
        state = ctx.storage_state()
        # B empty BEFORE seeding: real empty state on the fresh panel
        for s in [x for x in todo if x["state"] == "empty"]:
            results.append(take_shot(browser, state, s, errors))
        fixture = seed(page)
        ctx.close()
        for s in [x for x in todo if x["fixture"] == "seeded"
                  or x["tier"] in "CE"]:
            results.append(take_shot(browser, state, s, errors))
        for s in [x for x in todo if x["state"] == "error"]:
            results.append(take_shot(browser, state, s, errors,
                                     intercept="error"))
        for s in [x for x in todo if x["state"] == "loading"]:
            results.append(take_shot(browser, state, s, errors,
                                     intercept="loading"))
        browser.close()

    order = {s["file"]: i for i, s in enumerate(shots)}
    results.sort(key=lambda r: order[r["file"]])
    report = {
        "tiers": tiers, "matrix_defined": len(shots),
        "fixture": fixture,
        "taken": sum(1 for r in results if r["status"] == "taken"),
        "passed": sum(1 for r in results if r["pass"]),
        "failed": [r["file"] for r in results if r["status"] == "failed"],
        "blocked": [{"file": r["file"], **r["blocked"]}
                    for r in results if r["status"] == "blocked"],
        "human_checks_pending": "pack §4 criteria 2/3/5/7 (tokens, state "
                                "honesty, disabled reasons, visual diff) "
                                "are QA/UI-UX checks on the images",
        "page_errors": errors, "results": results,
    }
    with open(os.path.join(SHOTS_DIR, "screenshots-report.json"), "w") as fh:
        json.dump(report, fh, indent=2)
    print(json.dumps({k: report[k] for k in
                      ("tiers", "matrix_defined", "taken", "passed",
                       "failed", "blocked")}, indent=2))
    return 0 if not report["failed"] else 1


def self_test():
    shots = matrix("ABCDE")
    counts = {t: sum(1 for s in shots if s["tier"] == t) for t in "ABCDE"}
    assert counts == {"A": 48, "B": 36, "C": 12, "D": 12, "E": 1}, counts
    assert len(shots) == 109
    names = [s["file"] for s in shots]
    assert len(set(names)) == 109, "duplicate filenames"
    pat = re.compile(r"^[a-z]+-[a-z-]+-(1440|1024|768|375)-"
                     r"(dark|light)-(fa|en)\.png$")
    assert all(pat.match(n) for n in names)
    for s in shots:  # every section signs off on A+B+C = 16 (pack §1)
        pass
    for section in SECTIONS:
        abc = [s for s in shots if s["section"] == section
               and s["tier"] in "ABC"]
        assert len(abc) == 16, (section, len(abc))
    # pack §1: agents sign-off also needs the drawer shot (17 with E)
    agents = [s for s in shots if s["section"] == "agents"
              and s["tier"] in "ABCE"]
    assert len(agents) == 17, len(agents)
    assert any(s["file"] ==
               "agents-agent-detail-drawer-1440-dark-fa.png"
               for s in shots), "drawer shot defined"
    assert not any(s["blocked"] for s in shots
                   if s["state"] in ("chart-empty", "chart-error")), \
        "chart states unblocked (G4)"
    assert ("dashboard", "loading") in STATE_SELECTORS
    assert STATE_SELECTORS[("dashboard", "loading")] == \
        "#dashGrid.dash-loading"
    blocked = [s for s in shots if s["blocked"]]
    assert blocked and all(s["blocked"]["owner"] for s in blocked)
    b_states = {(s["section"], s["state"]) for s in shots
                if s["tier"] == "B"}
    assert len(b_states) == 18  # 6 sections x empty/error/loading
    print(f"self-test ok: counts={counts} total=109 unique=109 "
          f"blocked={len(blocked)}")
    return 0


def main():
    ap = argparse.ArgumentParser(
        description="Phase 1 screenshots: A48+B36+C12+E1 (+D12 sampled)")
    ap.add_argument("--dry-run", action="store_true",
                    help="print full 109-shot matrix and exit (no panel)")
    ap.add_argument("--self-test", action="store_true",
                    help="matrix logic assertions and exit (no panel)")
    ap.add_argument("--matrix", default=None,
                    help="tiers to run, e.g. A, B, ABCE (default ABCE)")
    ap.add_argument("--include-d", action="store_true",
                    help="also run D sampled tier (release only)")
    args = ap.parse_args()
    if args.self_test:
        return self_test()
    if args.dry_run:
        shots = matrix("ABCDE")
        for s in shots:
            tag = (f" BLOCKED {s['blocked']['blocker']} "
                   f"owner={s['blocked']['owner']}") if s["blocked"] else ""
            print(f"{s['tier']} {s['file']} fixture={s['fixture']}{tag}")
        counts = {t: sum(1 for s in shots if s["tier"] == t)
                  for t in "ABCDE"}
        print(f"total: {len(shots)} shots {counts}, "
              f"blocked reported: "
              f"{sum(1 for s in shots if s['blocked'])}")
        assert len(shots) == 109
        assert len({s['file'] for s in shots}) == 109
        return 0
    tiers = (args.matrix or "ABCE").upper()
    if args.include_d and "D" not in tiers:
        tiers += "D"
    assert set(tiers) <= set("ABCDE") and tiers, tiers
    return run(tiers)


if __name__ == "__main__":
    sys.exit(main())
