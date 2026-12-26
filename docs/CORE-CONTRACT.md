# Tunnel Core Contract and Roadmap

Status: proposal (phase zero, documentation only)
Owner: Network & Tunnel Cores
Scope: tunnel cores, their network behaviour, and the shared contract a new
core must satisfy so it can be added without redesigning the panel or agent.
First core: `ctunnel`. Later cores are added one by one.

This document maps what exists today in `quantum-cores`, `quantum-panel`
(`dev`) and `quantum-agent` (`dev`), assesses `ctunnel`, and proposes the
shared contract plus the order for hardening/adding the remaining cores.
It changes no code.

## 1. What exists today

### 1.1 `quantum-cores` — artifact index

Fourteen cores, each a directory with `MANIFEST.json` + `NOTICE.md`:
backhaul, chisel, ctunnel, easytier, frp, gost, hysteria, naive, rathole,
sing-box, udp2raw, waterwall, wstunnel, xray.

All manifests share one schema:
`{core, upstream, license, latest, versions[{tag, assets{<os-arch>:{name,
sha256}}}], methods[]}`. Every asset carries a `sha256`. Methods carry
`id, name, title, family, layer, transport, ipver, needs_port, userspace,
mikrotik` (ctunnel/hysteria/sing-box also `overhead`).

Per `README.md` and `MANIFESTS-ARE-INDEX.md`, manifests are a manually
curated, **non-authoritative index**. Releases are authoritative: tag
`<core>-v<semver>`, assets `<core>-<os>-<arch>.tar.gz` plus a detached
ed25519 `.sig`. No core source or binaries live in git. The panel must
verify sha256 + signature before handing an artifact to an agent
(fail-closed).

| core | latest | upstream | license | platforms | methods |
|---|---|---|---|---|---|
| backhaul | 0.7.2 | Musixal/Backhaul | AGPL-3.0 | amd64, arm64 | 8 |
| chisel | 1.10.1 | jpillora/chisel | MIT | amd64, arm64 | 1 |
| ctunnel | 2.0.0 | CIAUB/C-Tunnel | AGPL-3.0 | amd64, arm64 | 49 |
| easytier | 2.7.1 | EasyTier/EasyTier | LGPL-3.0 | amd64, arm64 | 1 |
| frp | 0.61.1 | fatedier/frp | Apache-2.0 | amd64, arm64 | 16 |
| gost | 3.3.3 | go-gost/gost | MIT | amd64, arm64 | 37 |
| hysteria | 2.14.0 | apernet/hysteria | MIT | amd64, arm64 | 2 |
| naive | 154.0.8037.49-5 | klzgrad/naiveproxy | BSD-3 | amd64, arm64 | 1 |
| rathole | 0.5.0 | rapiz1/rathole | Apache-2.0 | amd64, arm64 | 6 |
| sing-box | 1.14.4 | SagerNet/sing-box | GPL-3.0 | amd64, arm64 | 16 |
| udp2raw | 20230206.0 | wangyu-/udp2raw | MIT | amd64 only | 4 |
| waterwall | 1.6.0 | radkesvat/WaterWall | MPL-2.0 | amd64, arm64 | 18 |
| wstunnel | 10.1.9 | erebe/wstunnel | BSD-3 | amd64, arm64 | 2 |
| xray | 26.11.9 | XTLS/Xray-core | MPL-2.0 | amd64, arm64 | 17 |

Known drift: the `quantum-cores` README table still lists ctunnel 1.1.1 /
xray 24.12.31 and omits easytier, hysteria, naive, sing-box and waterwall.
Manifests/releases are ahead of the README. `udp2raw` has no arm64 asset.

### 1.2 `quantum-agent` — a real driver contract already exists

`internal/engine/engine.go` defines `Driver`:

- `ID`, `Validate(params)`, `EnsureBinary(ctx)`, `Start`, `Stop`,
  `Reload` (sentinel `ErrRestartRequired` makes the manager stop+start),
  `Uninstall(ctx)`
- `Health(inst) Health{OK, Detail, LatencyMs, Since}`
- `Counters(inst) Counters{WireRx/Tx + WireKnown, PayloadRx/Tx +
  PayloadKnown}`

`Instance`/`TunnelSpec` carry opaque `Params json.RawMessage`; only the
named engine interprets its params. Optional interfaces:
`ForwardAddresser`, `Describer` → `EngineInfo{ID, Version, ParamsSchema}`,
`ProcessInfoer`, `BinaryInfoer` (`internal/engine/capabilities.go`; absence
is reported as unknown, not zero).

Supporting pieces: `registry.go` (register/lookup), `manager.go`
(desired-state `Reconcile`, `Status()`, `EnginesStatus()`, `ValidateAll`),
`verify.go` (`VerifyArtifact`: sha256 + ed25519, fail-closed).

Drivers live in `internal/agent/*_driver.go`: backhaul, chisel, ctunnel,
easytier, frp, gost, hysteria (plus a sing-box-backed variant), matrix,
naive, rathole, singbox, waterwall, wg (with udp2raw as a companion),
wstunnel, xray — most with unit tests and several integration tests.
Shared plumbing: `driver_core.go` (generic instance table, reload/stop/
uninstall), `engine_common.go` (`EnginePin`, supervision, tarball
extract/cache), `engine_manifest.go` (panel manifest fetch),
`core_github.go` (release tag/asset naming, direct download + `.sig`).

### 1.3 `quantum-panel` — discovery, templates, benchmark

- `internal/panel/cores_discovery.go`: enumerates `quantum-cores` GitHub
  releases, parses tags/assets, selective import with proof.
- `internal/panel/cores_manifest.go`: fetches raw `MANIFEST.json` per core
  for methods/license/upstream (aliases `wst→wstunnel`,
  `singbox→sing-box`).
- `internal/panel/engineartifacts.go` + `docs/ENGINE-ARTIFACTS.md`:
  upload/sign/deliver artifacts, panel-side verification, per-agent
  manifest endpoint.
- `internal/panel/enginetemplates.go`: hand-maintained per-engine param
  form fields (EN/FA labels, generators, secret stripping/merging).
  Templates exist for most cores including ctunnel, but **not easytier or
  naive**, although both have agent drivers and manifests.
- `internal/panel/methodboard.go`, `benchmark.go`: method candidates from
  agent catalogs joined with manifest metadata; carrier probing/scoring.
  Benchmark only recommends; applying a winning method needs employer
  approval.
- `internal/panel/tunnelhealth.go`, `tunnel.go`, `metrics.go`,
  `health.go`, `enginejobs.go`: layered health probes, status/logs/action
  handlers, metrics, engine jobs.

## 2. ctunnel assessment

`ctunnel/MANIFEST.json`: single version `ctunnel-v2.0.0`, assets
`ctunnel-linux-{amd64,arm64}.tar.gz` with sha256 pins. 49 methods in six
families: kernel-l3 ×16, kernel-l2 ×7, udp-crypt ×11, stealth ×2,
reverse-l4 ×9, gaming ×4. `ctunnel/NOTICE.md`: built from source from a
human-provided deterministic v2.0.0 snapshot, `CGO_ENABLED=0`, methods
mirror upstream `pkg/catalog/catalog.go`, AGPL aggregation, zero upstream
source in Quantum repos.

Agent side, `internal/agent/ctunnel_driver.go` is by far the largest
driver. It has a pinned version (2.0.0), the full 49-method catalog, typed
params (side, artifact/sha256/signature pins, method, direction, carrier
and public ports, MTU, lanes, GRE key, VNI, rate, SNI, secret kept in a
0600 env file), validation, kernel bring-up/teardown, relay,
`Describe()` publishing methods as its params schema, manifest-first
`EnsureBinary` with pinned fallback, health (through-tunnel TCP probe on
the Iran end; process-alive + relay-bound on the foreign end;
interface-up for kernel-direct), counters (iptables wire bytes; interface
payload bytes), uninstall and forward addressing. Tests:
`ctunnel_driver_test.go`, `ctunnel_ensure_test.go`,
`ctunnel_integration_test.go`.

Strengths: complete method catalog, verified artifacts, typed validated
params, secret hygiene, real through-tunnel health on one end, wire vs
payload counters.

Gaps (see §3): health semantics differ per end with no standard states or
reason codes; params schema is an informal example map; kernel methods
need root/modules but the contract has no capability/requirement field or
permission error type; logs are ad hoc; the method catalog is duplicated
across manifest, driver and panel.

Not verified in this mapping: release assets/signatures against manifests,
driver registration site, integration test results, panel UI completeness.
No core was run; no Iran/foreign lab test was performed. Those checks
belong to the ctunnel hardening task with network/lab testing and QA.

## 3. Proposed shared core contract

Keep the existing `Driver` interface as the base — it is sound — and close
these gaps. A core is "contract-complete" when every item below holds.

### 3.1 Identity and metadata (single source)

- One versioned manifest schema per core: id, upstream, license, version,
  per-platform assets with sha256 + signature, methods.
- Method entries gain requirements: privileges (root, kernel modules,
  raw sockets), ports, MTU/overhead, IP versions, transport, userspace vs
  kernel, MikroTik support.
- The manifest (or a generated artifact from it) is the single source for
  the method catalog; driver and panel consume it instead of duplicating
  lists. README tables are generated, not hand-edited.

### 3.2 Configuration

- Params are described by a versioned JSON Schema published via
  `Describer`; panel form templates are generated from (or checked
  against) that schema so they cannot drift (closes the easytier/naive
  template gap).
- Config carries a schema version; the driver validates and migrates or
  rejects with a typed config error. Secrets are marked in the schema,
  stored 0600, never logged, stripped on export.

### 3.3 Lifecycle

- `Validate → EnsureBinary → Start → (Reload | restart) → Stop →
  Uninstall`, driven by desired-state reconcile.
- Add explicit start/stop timeouts and a readiness signal separate from
  health; restart is stop+start with the same instance identity.
- `EnsureBinary` is fail-closed: sha256 + ed25519 verified before use;
  pinned fallback must match the manifest pin.

### 3.4 Health and status

- Standard states: `starting`, `healthy`, `degraded`, `unhealthy`,
  `stopped`, `failed`, each with a machine-readable reason code and a
  human detail string.
- Health semantics are declared per core: through-tunnel probe (preferred),
  peer-visible probe, or liveness-only — never silently weaker.
- Status reports running, health, counters, last error (typed, §3.7),
  installed version and instance count.

### 3.5 Metrics

- Mandatory: wire and payload byte counters with known/unknown flags
  (as today), uptime, restart count.
- Where the core supports it: packet counts, loss, RTT/jitter,
  reconnects — declared as capabilities, absent = unknown, never zero.
- Benchmark/methodboard results stay panel-side and only recommend;
  applying a method requires employer approval.

### 3.6 Logs

- Per-instance structured log stream with levels, timestamps and core/
  instance ids; secret redaction is a contract requirement, not per-driver
  goodwill.
- Panel/agent log endpoints expose the same stream; retention limits are
  declared by the agent.

### 3.7 Errors

- Typed taxonomy: `config`, `artifact` (download/verify), `network`,
  `permission` (root/module/raw-socket), `peer`, `internal`; each with a
  retryable flag and a stable code. Free-string `LastError` becomes a
  typed error with detail.

### 3.8 Capabilities and versioning

- Optional interfaces stay optional but are discoverable: forward
  addressing, process info, binary info, metrics depth, log stream.
- Contract version is negotiated between panel and agent; a core declares
  minimum agent/panel versions. Adding a core must not require panel or
  agent redesign — only a driver, a manifest and a generated template.

### 3.9 Testing bar (per core, before "done")

- Unit tests for validation, config rendering, lifecycle transitions and
  error mapping; integration test where infrastructure allows.
- Health/metrics/log behaviour verified against §3.4–3.6, including the
  foreign-end semantics.
- Real Iran/foreign lab test through the readiness checklist managed by
  the Senior Manager; test servers are time-limited and costly.
- Unrun tests are reported as unrun with the reason, never as passed.

## 4. Roadmap after ctunnel

Drivers already exist for nearly all cores, so this is a
contract-hardening and verification order, one core at a time:

1. **ctunnel** — first, fully: contract gaps in §2, both-end health,
   kernel-method requirements/permissions, lab test.
2. **frp** — mature reverse-L4 reference; baseline for the contract.
3. **backhaul, rathole** — same reverse-L4 shape; proves the contract
   generalises.
4. **chisel, wstunnel** — few-method WebSocket carriers; cheap wins.
5. **gost** — 37 methods; stress-tests catalog and config schema.
6. **xray, sing-box, hysteria, naive** — proxy family, config-heavy;
   needs schema/log/error taxonomy; add the missing naive panel template.
7. **waterwall** — 18 methods, raw-IP overlap with ctunnel.
8. **easytier** — mesh semantics differ; add missing panel template and
   decide mesh vs tunnel contract scope.
9. **udp2raw** — last: amd64-only, raw-socket/root needs, currently a
   WireGuard companion rather than a standalone driver.

Each step: manifest/schema alignment, driver contract check, panel
template generated/verified, tests per §3.9, benchmark methodboard entry,
then lab verification before the core is declared ready.

## 5. Open questions for review

- Should the manifest become authoritative (signed) instead of an index,
  removing release enumeration from discovery?
- JSON Schema as the params contract, or a Go-struct-derived schema?
- Mesh cores (easytier, sing-box mesh): same contract or a mesh extension?
- Minimum health semantics required on the foreign end before a core is
  benchmark-eligible?

## Appendix: evidence index

Paths below are the exact repository files behind the findings in §1–§2.
`quantum-panel` and `quantum-agent` were read on `dev`; `quantum-cores`
on its default branch.

- `quantum-cores`: `README.md`, `MANIFESTS-ARE-INDEX.md`,
  `ctunnel/MANIFEST.json`, `ctunnel/NOTICE.md`, and
  `<core>/MANIFEST.json` + `<core>/NOTICE.md` for backhaul, chisel,
  easytier, frp, gost, hysteria, naive, rathole, sing-box, udp2raw,
  waterwall, wstunnel, xray.
- `quantum-agent`: `internal/engine/engine.go`,
  `internal/engine/registry.go`, `internal/engine/manager.go`,
  `internal/engine/capabilities.go`, `internal/engine/verify.go`,
  `internal/agent/ctunnel_driver.go`,
  `internal/agent/ctunnel_driver_test.go`,
  `internal/agent/ctunnel_ensure_test.go`,
  `internal/agent/ctunnel_integration_test.go`,
  `internal/agent/driver_core.go`, `internal/agent/engine_common.go`,
  `internal/agent/engine_manifest.go`, `internal/agent/core_github.go`,
  and `internal/agent/*_driver.go` for the other cores.
- `quantum-panel`: `internal/panel/cores_discovery.go`,
  `internal/panel/cores_manifest.go`,
  `internal/panel/engineartifacts.go`, `docs/ENGINE-ARTIFACTS.md`,
  `internal/panel/enginetemplates.go`, `internal/panel/methodboard.go`,
  `internal/panel/benchmark.go`, `internal/panel/tunnelhealth.go`,
  `internal/panel/tunnel.go`, `internal/panel/metrics.go`,
  `internal/panel/health.go`, `internal/panel/enginejobs.go`,
  `internal/store/engineartifacts.go`, `internal/store/engine_jobs.go`.

Not verified: release assets/signatures against manifests, driver
registration site, integration-test results, panel UI completeness per
core. No core was run and no Iran/foreign lab test was performed.
