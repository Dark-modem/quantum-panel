# Quantum Panel — Phase 0 test-coverage map and test plan

Owner: Quantum QA (automated QA, no number)
Status: proposal for review. Documentation only; this change adds no test code.
Date: 2026-12-27

## 1. Scope and method

In scope, and only these six sections: **dashboard, agents, topologies,
tunnels, cores, benchmark**. Other sections stay untouched. Only the
`ctunnel` core is in scope until it is fully tested; other cores are added
one by one later. Benchmark only *recommends* the better method; applying
the winning method requires client approval. Network/lab testing of
ctunnel and benchmark is a separate role and is out of scope here; this
plan covers unit/integration tests for the Go code, end-to-end tests for
the six sections, UI regression, and QA verification of team Pull
Requests before they go to the client for merge.

Baseline mapped (branch `dev`, public repos only, `legacy/` excluded):

| Repo | `dev` head | Files | Go files | `*_test.go` | Non-test Go |
| --- | --- | ---: | ---: | ---: | ---: |
| Dark-modem/quantum-panel | `ed54b43f3878dc8060ccf383cbed2680596436dd` | 559 | 447 | 244 | 203 |
| Dark-modem/quantum-agent | `ed86538e0d672c88f37c69557b152bd9f8d6e598` | 364 | 314 | 164 | 150 |

Method: full file-tree inventory of both repos at the heads above, plus
reading the CI workflows, `go.mod` files and the shared test harnesses.
Test-file counts are an inventory, **not** line/branch coverage. No
coverage percentage is claimed in this document because none was measured
yet (see §4, Phase A, step 1). Same-stem pairing (`foo.go` vs `foo_test.go`) is
used only as a gap heuristic: a file without a same-stem test may still
be covered by another test file, and a same-stem test does not prove good
coverage.

Not executed for this document: the Go test suites were **not run**
locally. The panel/agent modules require the private
`github.com/Dark-modem/quantum-protocol` module (CI fetches it with a
repo-scoped token), so a plain local `go test ./...` cannot be assumed to
work from a fork. This is recorded honestly per the team rule that an
unrun test is never reported as passing.

## 2. What already exists

### 2.1 quantum-panel

- 244 Go test files (~2.2 MB) against 203 non-test Go files (~2.8 MB).
  By package (test files out of total Go files, totals include tests):
  `internal/panel` 227 test files out of 407 Go files in total,
  `internal/store` 12 of 26, `internal/pasarguard` 4 of 10,
  `tests/fakeagent` 1 of 2, `cmd/quantum-panel` 0 of 1,
  `tests/soak60` 0 of 1.
- 22 Node UI regression suites (`internal/panel/*.test.cjs`) driven from
  Go wrapper tests, e.g. `bench_wizard_test.go`, `agents_ui_test.go`,
  `cores_checker_ui_test.go`, `topology_wizard_ui_test.go`,
  `ctunnel_ui_test.go`, `tunnel_overview.test.cjs`.
- `tests/` also holds Playwright smoke scripts (`ui_smoke.py`,
  `ui10_smoke.py`, `ui11_smoke.py`, `wizard_smoke.py`) with container
  wrappers, a fake agent, a soak program, and shell suites for the
  installer and release scripts.
- Hermetic harness: `TestMain` in `internal/panel/test_main_test.go`
  redirects config/frp/backhaul dirs to temp dirs and stubs systemctl,
  host commands, dialing, external IP lookup and manifest fetching, so
  the suite does not touch the host or network by default.
  `hermetic_test.go` documents the Linux/Windows differences.
- CI (`.github/workflows/ci.yml`, push + pull_request): `go build`,
  `go vet`, build with `-tags legacy`, `gofmt -l`, `go test -count=1 ./...`
  (default and legacy tags), installer-wrapper and release-scripts shell
  suites. The Playwright smoke scripts and container tests are **not**
  in CI.

### 2.2 quantum-agent

- 164 Go test files (~1.3 MB) against 150 non-test Go files (~1.7 MB).
  By package (test files out of total Go files, totals include tests):
  `internal/agent` 155 test files out of 275 Go files in total,
  `internal/engine` 4 of 10, `internal/hardening` 4 of 18,
  `internal/infra` 1 of 6, `internal/balancer` 0 of 3,
  `internal/engine/faketest` 0 of 1, `cmd/quantum-agent` 0 of 1.
- Extensive driver/integration-named suites (ctunnel, frp, gost,
  hysteria/sing-box, rathole, wireguard, xray, balancer lab, hostile
  panel, overnight series) and installer/container shell+Python suites
  under `tests/`.
- Same hermetic `TestMain` pattern as the panel.
- CI: build/vet/gofmt/`go test -count=1 ./...` (default and legacy),
  plus installer script suites. The real-network e2e/lab shell suites
  are not in CI.

### 2.3 Cross-cutting observations

1. The suites are already large; the risk is not absence of tests but
   **unknown actual coverage**, env-gated/skippable UI tests, and no
   browser-level e2e gate in CI for the six sections.
2. Some UI renderer tests are env-gated (`QUANTUM_UI_RENDERER=1`, see
   `dashboard_scope_ui_test.go`) and Node-driven tests skip when Node is
   unavailable, so a green CI run can silently skip UI regression.
3. `internal/panel` is one very large package (407 Go files) and the UI
   is very large single files (`app.js`, `index.html`, `enterprise.css`,
   `i18n-fa.js`); UI tests therefore lean on string/VM harnesses rather
   than component tests.
4. CI depends on a private module token; whether fork Pull Requests get
   a working CI run must be verified once, explicitly, because QA sign-off
   depends on it.

## 3. Coverage map by section (panel)

Keyword-matched test-file counts below overlap between sections and are
indicative only.

| Section | Existing test surface (examples) | Main gaps |
| --- | --- | --- |
| dashboard (~15 files) | `dashboard_test.go`, `dashboard_scope_ui_test.go` + `dashboard_server_ui.test.cjs`, `matrix_dashboard_test.go`, `metrics_test.go`, `server_metrics_test.go`, `traffic_*_test.go`, `status_truth_ui.test.cjs`, `resource_truth_ui.test.cjs` | `overview.go` has no same-stem test; renderer tests env-gated; no CI browser e2e for dashboard load/empty/error states; no visual regression for dark (black/sky-blue) vs light (white/sky-blue), fa RTL vs en |
| agents (~20 files) | `agenthub_test.go`, `agentreg_test.go`, `agent_topology_test.go`, `agent_update_*_test.go`, `agentmaintenance_test.go`, `agents_ui.test.cjs`, `tests/fakeagent` | `uiapi_agents.go`, `agent_parse.go`, `agent_ops_ctrl.go`, `agent_compat.go`, `agentproto.go` have no same-stem test; no e2e for enrollment-token create → agent connects → revoke; offline/reconnect and stale-agent states not covered end-to-end |
| topologies (~30 files) | `topology_test.go`, `topo_dc_test.go`, `topogen_test.go`, `cluster_test.go`, `e2e_mesh_test.go`, topology create/delete/wizard/node-click UI suites | `cluster_dns.go`, `cluster_join.go`, `cluster_lb.go`, `cluster_mesh.go`, `cluster_net.go`, `uiapi_topo.go` have no same-stem test; two-datacenter invariant (one Iran, one abroad) and backup-tunnel behaviour not asserted end-to-end in CI |
| tunnels (~34 files) | `tunnelhealth_test.go`, `tunnel_action_test.go`, `tunnel_overview.test.cjs`, carrier/matrix/peer suites, `pathtest_test.go` | `tunnel.go` itself (the largest tunnel file) has no same-stem test; create/edit/delete tunnel flow, backup promotion on failure, and health state transitions lack e2e coverage |
| cores (~33 files) | `cores_discovery_test.go`, `cores_manifest_test.go`, `cores_selective_test.go`, `cores_channel_test.go`, cores art/checker UI suites, `ctunnel_ui.test.cjs`, engine artifact/template/install-gate suites | `channel_catalog_agent.go`, `channel_catalog_http.go`, `channel_catalog_linux.go`, `enginejobs.go` have no same-stem test; ctunnel is the only in-scope core but panel-side ctunnel coverage is UI-only — the panel↔agent ctunnel contract needs an integration test (network/lab part stays with the lab role) |
| benchmark (~8 files) | `benchmark_test.go`, `benchmark_pair_owned_test.go`, `bench_wizard.test.cjs` + wrapper, `methodboard_test.go`, `perf_test.go`, `pathtest_test.go` | Thinnest section. `benchmark_pair.go` and `benchmark_pair_lifecycle.go` have no same-stem test; feature is incomplete, so lifecycle (start/poll/stop/cancel/timeout), different-datacenter eligibility, recommendation-only output and the client-approval gate before applying a winner all need explicit tests |

Agent-side gaps relevant to the six sections: `internal/balancer` has no
tests at all; `internal/engine` manager/registry/verify/capabilities
have no same-stem tests; `internal/infra` is 1 test file for 6 Go files;
`internal/agent/tunnel.go`, `agent_parse.go`, `agentproto.go`,
`agent_state.go`, `agent_health.go` have no same-stem tests. Ctunnel
driver/integration suites exist in the agent, but their network/lab
execution belongs to the lab role; QA owns the automated, hermetic part.

## 4. Test plan

### Phase A — measure before adding (first QA task after this plan)

1. Produce a real coverage baseline per package for both repos
   (`go test -count=1 -coverprofile=... ./...` and
   `go tool cover -func`), in CI or another environment that can fetch
   the private protocol module. Publish the numbers in the PR that adds
   them; do not backfill invented percentages.
2. Verify fork-PR CI actually runs (private-module token behaviour) and
   record the result; if it cannot run, agree the fallback gate with the
   senior manager before relying on CI for sign-off.
3. Make skipped tests visible: report Node-missing skips and
   `QUANTUM_UI_RENDERER` gating in CI output so UI regression cannot
   silently disappear.

### Phase B — close the named gaps, section by section

Priority order: benchmark lifecycle/approval gate, `tunnel.go`,
`uiapi_agents.go`/`uiapi_topo.go`, `overview.go`, cores channel catalog,
agent `internal/balancer` and `internal/engine` manager/registry.
For each: table-driven unit tests first, then one integration test
through the HTTP/UI API with the existing hermetic harness and fake
agent, reusing existing seams (`TestMain` stubs) instead of new
frameworks. Go's standard `testing` package and the existing Node
`.test.cjs` harness are sufficient; no new test dependency is proposed
without checking its official source, maintenance and permissions first.

### Phase C — end-to-end for the six sections

One Playwright flow per section, seeded through the real API like the
existing smoke scripts, run against a locally started panel with the
fake agent: dashboard renders seeded state (including empty and error
states); agents enrollment → connect → revoke; topology create with
Iran/abroad datacenters → tunnels appear → delete; tunnel create/edit/
delete and backup state; cores list/install-state (ctunnel only);
benchmark wizard eligibility → start → poll → recommendation shown,
with an explicit assertion that nothing is applied without approval.
Each flow runs in fa/RTL and en, dark and light, desktop and phone
widths, and fails on console errors or failed UI requests. Wire these
into CI as a separate job once they are stable; until then they are a
documented manual gate, reported as such.

### Phase D — UI regression

Keep the `.test.cjs` VM suites, remove silent skips where Node is
available in CI, and add screenshot/visual checks for the target theme
(clean black/sky-blue dark, white/sky-blue light) on the six section
pages only. Consistency fixes belong to the frontend owners; QA supplies
the failing check and the screenshot diff.

## 5. QA gate for team Pull Requests

Before a team PR goes to the client for merge, QA reports, in the PR or
to the senior manager:

- the exact tests/checks actually run and their result (an unrun test is
  reported as not run, with the reason — never as passing);
- whether the change touches one of the six sections and which section
  tests were added or updated;
- CI status, including any skipped/env-gated suites;
- for UI changes, fa/RTL + en and dark + light checks;
- after three failed attempts at the same problem, stop and report the
  problem and the attempts instead of continuing.

## 6. Risks and open questions

- Private `quantum-protocol` module: local/fork test execution may be
  blocked; Phase A step 2 decides the gate.
- Benchmark is incomplete; tests must pin current intended behaviour
  (recommendation only) without freezing unfinished internals.
- Very large single-file UI and single-package backend make targeted
  coverage measurement and test isolation harder; coverage is therefore
  reported per package and per section, not as one number.
- Lab/network results (ctunnel, benchmark under packet loss) come from
  the lab role; QA consumes their report and does not duplicate it.
