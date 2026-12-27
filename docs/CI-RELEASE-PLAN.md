# CI and release plan — phase-zero mapping

Status: proposal for review. This document changes no pipeline. It maps the
build, CI, release and install workflows that exist today in the public
`Dark-modem` repositories, lists the gaps and risks found, and proposes a
phased CI/release plan for the DevOps/release owner to implement in later,
separate pull requests.

Scope of the mapping (read-only, 2026-12-27): `quantum-panel` and
`quantum-agent` on `dev`, and the default branches of `quantum-release`,
`quantum-protocol`, `quantum-cores`, `quantum-lab` and `quantum`. Workflow
files, installer headers, release scripts and repository layout were read;
no script from any repository was executed for this mapping.

## 1. What exists today

### 1.1 CI

| Repository | Workflows | What runs |
| --- | --- | --- |
| `quantum-panel` | `ci.yml` (push + pull_request) | `go build`, `go vet`, legacy-tag build, `gofmt`, `go test` (default + legacy), installer-wrapper shell test, release-scripts shell test |
| `quantum-agent` | `ci.yml` (push + pull_request), `dev-panel-installer.yml` (push to `dev/panel-installer`), `release-notify.yml` (push to `main`) | Same Go build/vet/gofmt/test set as the panel, plus a second job with panel-installer Python tests, agent-installer bootstrap and release-state shell tests, and a container-safety test with a Docker stand-in. The dev-panel-installer workflow packages and verifies a Dev installer artifact. |
| `quantum-protocol` | `ci.yml` (push + pull_request) | `go build`, `go vet`, `gofmt`, `go test` |
| `quantum-release` | none | No `.github` directory, although `tests/` holds shell and Python suites for the bundle builder, channel catalog, staging and verification |
| `quantum-cores` | none | No `.github` directory, although `scripts/conformance.sh` is a read-only contract gate for published core releases |
| `quantum-lab` | none | No `.github` directory; lab scripts target two disposable SSH servers |
| `quantum` | `ci.yml`, `build-panel.yml`, `security.yml` | A separate, larger line: Go race tests, shell syntax and hermetic shell tests, tunnel labs with pinned cores, panel builds for amd64+arm64 with checksums and Ed25519 signatures, gosec and vulnerability checks. Its relationship to the panel/agent line needs an explicit ownership decision (see §2.8). |

Common traits of the panel/agent/protocol CI:

- One `ubuntu-latest` runner, Go version taken from `go.mod` (currently
  `go 1.23` in panel and agent).
- Panel and agent fetch the `quantum-protocol` module with a repo-scoped
  secret, `CI_GIT_TOKEN`, wired through a global git `insteadOf` rewrite,
  with `GOPRIVATE=github.com/Dark-modem/*`.
- The protocol module is pinned to the same pseudo-version in both
  `go.mod` files.
- No `permissions:` block, no `timeout-minutes`, and no `concurrency:`
  group in the three `ci.yml` files. Actions are referenced by major tag
  (`actions/checkout@v4`, `actions/setup-go@v5`), unlike the release
  workflow (`@v7`) and `dev-panel-installer.yml` (SHA-pinned, `# v4`).
- No lint beyond `vet`/`gofmt` (no staticcheck/golangci-lint config), no
  `govulncheck`, no race detector, no coverage, no cross-compile check for
  arm64, no shellcheck/actionlint, and no Dependabot configuration in any
  of the mapped repositories. The panel's `tests/ui_lint.js` and container
  smoke tests exist but are not wired into CI; the agent's real container
  installer test is likewise not in CI (only its safety stand-in is).

### 1.2 Release

The release line lives in `quantum-panel/.github/workflows/release.yml`,
driven by shell scripts in `.github/scripts/` (`release-plan.sh`,
`release-build.sh`, `release-publish.sh`, `release-promote.sh`,
`release-marker.sh`, `release-lib.sh`) and by the offline bundler in
`quantum-release/scripts/` (`build-release.sh`, `verify-bundle.sh`,
`stage-release.sh`, `next-version.sh`, engine packing and channel-catalog
tooling).

- Triggers: push to panel `main`, `repository_dispatch` (`main-updated`)
  sent by the agent's `release-notify.yml` on agent `main` pushes, and
  manual `workflow_dispatch` with kinds `prerelease`, `dev`, `latest`,
  `rehearsal` (default `rehearsal`).
- A merge into `main` builds and publishes the next `vX.Y.Z` as a
  **pre-release**; marking it **Latest** is a separate manual promotion of
  the same files (the owner's confirmation). Dev builds
  (`v0.0.0-dev.<date>.<sha>`) are manual and never what a plain install
  resolves to. A rehearsal builds and verifies with a throwaway key and
  publishes nothing; its files stay as run artifacts for 3 days.
- `release-plan.sh` decides what a run does; the same pair of panel/agent
  commits is never built twice. An agent-triggered run sleeps 5 minutes so
  a following panel merge lands in the same release.
- The run checks out panel, agent (pinned SHA), `quantum-release` (`main`),
  `quantum-cores` (`main`, the engine ledger) and `quantum-protocol`
  (`main`), sets up Go from the panel `go.mod`, and builds panel + agent
  for linux/amd64 and linux/arm64 into a signed offline bundle
  (`quantum-bundle-<version>.zip`: binaries, installers, checksums +
  signatures, `signing-public.pem`).
- `next-version.sh` computes the next version as one patch above the
  highest existing `vX.Y.Z` tag (or `v1.0.0`). `latest-release.txt` on
  `main` names the version a plain install gets (currently
  `v1.0.0-alpha.30`, i.e. still on the alpha line).
- Signing: the release key is the `QUANTUM_SIGNING_KEY` repository secret,
  written to a `umask 077` file for the build and removed in an `always()`
  step. Engine artifacts use a separate Ed25519 key whose public half is
  pinned in agent binaries and recorded in `quantum-release/keys/` and
  `quantum-cores` manifests; the panel verifies sha256 + signature before
  handing a core to an agent (fail-closed).
- `quantum-cores` is a release channel, not a source repo: no source or
  binary in git, one GitHub release per core per version
  (`<core>-v<semver>`), assets `<core>-<os>-<arch>.tar.gz` plus detached
  `.sig`. `MANIFEST.json` files are a human index only; releases are the
  authoritative record. ctunnel 1.1.1 is published for amd64+arm64;
  udp2raw has an arm64 gap.
- Workflow hardening already present: `permissions: contents: write` only
  where needed, per-kind concurrency groups that never cancel a running
  publication, `persist-credentials: false` on read checkouts, a 60-minute
  timeout, and rehearsal mode for safe dry runs.

### 1.3 Install and upgrade

- Panel: `install.sh` is a wrapper that resolves the version (Latest, else
  newest pre-release; `--version`, `--dev-build`, `--dev` overrides),
  downloads the bundle zip + `SHA256SUMS`, verifies the bundle sha256 and,
  **when openssl is present**, the Ed25519 signature of `SHA256SUMS`
  (fail-closed on a bad signature), then hands over to the in-bundle
  `install-panel.sh` (hardened systemd unit, TLS certificate, generated
  admin password at `/etc/quantum-panel/initial-admin-password` mode 0600,
  firewall rule, service start + verify).
- Agent: `install-agent.sh` (plus `install-panel.sh`) lives in
  `quantum-agent`; enrollment uses `--server` + `--token` (or
  `--token-file` / environment), verifies the panel CA before sending the
  token, installs a systemd service, and supports `--version`,
  `--dev-build`, `--uninstall`. A newer channel-catalog installer wrapper
  (`install.sh` in the agent repo, catalog v1 with signed entries) exists
  alongside the classic installers.
- Offline path: fetch the bundle once, verify with
  `quantum-release/scripts/verify-bundle.sh` against an independently
  authenticated sha256, then run the in-bundle installer. The digest is
  the trust anchor; everything inside the zip is checked after it.
- Known installer issues are already recorded in
  `quantum-release/RELEASE-REQUESTS.md` (checksum verification ordered
  after the systemd check, shellcheck findings, checksum-mismatch output).
- No documented backup/restore or rollback procedure was found in the
  panel/agent installers. Rollback exists only in the lab harness
  (`quantum-lab/scripts/deploy.sh --rollback --wipe`). There is no
  Dockerfile or compose file in panel/agent/release/cores/lab, so there is
  no containerised local environment yet; container tests exist as shell
  suites but are not a supported dev environment.
- Logging/monitoring: the panel shows tunnel status and live logs; no
  health endpoint contract, log rotation policy, metrics export or
  alerting was found in the mapped DevOps surface.

## 2. Gaps and risks

1. **Fork pull requests cannot fetch the protocol module.** Team workflow
   is fork → branch → PR to `dev`, but `CI_GIT_TOKEN` is a repository
   secret and secrets are not available to workflows from forks. The first
   team PRs will likely fail CI at module fetch unless the protocol module
   is public to the runner, vendored, or fetched another way. This is the
   single most urgent CI gap because it blocks the agreed team workflow.
2. **Toolchain drift.** `go.mod` says `go 1.23` and CI builds with it,
   while `build-release.sh` pins `GOTOOLCHAIN=go1.26.9` because the 1.23
   standard library has known vulnerabilities. CI therefore tests a
   different toolchain than the one that ships, and the shipped toolchain
   is pinned in a shell script rather than in `go.mod`.
3. **Release tooling has no CI.** `quantum-release` and `quantum-cores`
   have substantial test/conformance suites that run nowhere automatically.
   A broken bundler or a non-conforming core release is discovered during
   a release, not on a pull request.
4. **Supply-chain pinning is inconsistent.** Release workflow actions are
   `@v7` tags, CI actions are `@v4`/`@v5` tags, one workflow is SHA-pinned.
   No Dependabot, no `govulncheck`, no SBOM or build provenance
   attestation, and release checkouts of `quantum-release`,
   `quantum-cores` and `quantum-protocol` follow `main` rather than a
   pinned commit (the protocol checkout can also drift from the
   pseudo-version pinned in both `go.mod` files).
5. **CI hygiene.** No least-privilege `permissions:`, timeouts or
   concurrency cancellation in `ci.yml` files; the token-bearing git
   rewrite is global for the whole job; stray committed artifacts exist
   (a file named `=` in the panel root, `tests/.ui11-last.log`, agent test
   status files, probe scripts in `quantum-release/tests/`), which
   suggests `.gitignore` and secret-scanning gaps.
6. **Install trust anchor.** The one-line installer is fetched from `main`
   and piped to bash; signature verification is skipped when openssl is
   absent, leaving a sha256 taken from the same release as the only check.
   Enrollment tokens passed on the command line are visible in shell
   history and the process list (a token-file option exists but is not the
   documented default). The generated admin password file must be read and
   deleted by hand.
7. **No rollback, backup or upgrade contract.** Upgrades are "install a
   newer version"; there is no documented way back, no pre-upgrade backup
   of panel state, and no health-gated promotion on the host. The lab
   rollback does not cover production installs.
8. **Ownership ambiguity.** The `quantum` repository carries its own CI,
   release and security workflows (including race tests and gosec that the
   panel/agent line lacks). Whether it is legacy, a parallel line, or a
   source of reusable gates must be decided explicitly; until then its
   stronger checks do not protect the shipping line.
9. **Versioning transition.** `latest-release.txt` still names an alpha
   (`v1.0.0-alpha.30`) while `next-version.sh` already computes `vX.Y.Z`
   patch bumps. The alpha→stable cut-over, and what a plain install gets
   during it, should be written down before the first `v1.0.0`.
10. **Key management.** One release key in one repository secret, one
    engine key pinned into shipped agent binaries. Rotation, revocation
    and compromise recovery for both keys are undocumented; rotating the
    engine key implies an agent fleet upgrade path that does not exist yet
    on paper.

## 3. Proposed plan

Phased so each step is a small, reviewable PR. Nothing here changes the
publication rule (merge to `main` → pre-release; Latest only by owner
confirmation; PRs target `dev`, never `main`).

### Phase A — unblock team CI (first)

1. Make fork PRs green: decide how CI fetches `quantum-protocol` without
   repository secrets (public module access, a `replace` to a vendored
   copy for CI, or `go mod vendor` in panel/agent). Verify with a real
   fork PR before declaring it done.
2. Add least-privilege `permissions: contents: read`, `timeout-minutes`
   and concurrency cancellation to the three `ci.yml` files; scope the
   token rewrite to the module fetch instead of the whole job.
3. Align the toolchain: raise `go` in `go.mod` (panel, agent, protocol) to
   the version releases are built with, and drop the script-level
   `GOTOOLCHAIN` pin once CI and release agree.
4. Add Dependabot (Go modules + GitHub Actions) to panel, agent and
   protocol; pin actions by SHA with version comments, starting with the
   release workflow.

### Phase B — close the test gaps

5. CI for `quantum-release`: run its shell/Python suites on push/PR
   (bundle builder tests, channel-catalog tests, verify/stage tests) with
   no signing key and no network beyond checkout.
6. CI for `quantum-cores`: run `scripts/conformance.sh` on push/PR and on
   release publication, so manifest/release parity is gated continuously.
7. Panel/agent CI additions, in order: `govulncheck`, shellcheck +
   actionlint, arm64 cross-compile build, race detector on a nightly or
   label-triggered job, panel `ui_lint.js`, and the real container
   installer tests as a separate job (Docker available on the runner).
8. Repository hygiene: remove stray artifacts, extend `.gitignore`, enable
   secret scanning + push protection where the plan allows.

### Phase C — release hardening

9. Pin release-time checkouts (`quantum-release`, `quantum-cores`,
   `quantum-protocol`) to recorded commits, and assert the protocol commit
   equals the `go.mod` pin in both modules before building.
10. Add build provenance attestation and an SBOM to the bundle; publish
    the bundle sha256 through a second channel so offline verification has
    an independent anchor by default.
11. Document the alpha→`v1.0.0` cut-over and the versioning contract
    (patch-only auto-bump, Latest promotion, dev builds, rehearsal) in one
    place, and record key rotation/revocation runbooks for the release
    and engine keys.

### Phase D — install, upgrade, operate

12. Installer: require signature verification (install or bundle openssl,
    fail closed when unavailable), default enrollment to `--token-file`,
    and fix the recorded `RELEASE-REQUESTS.md` items.
13. Upgrade/rollback contract: pre-upgrade backup of panel state and
    config, keep the previous binary + bundle, health check after start,
    one-command rollback to the previous version; test it in a container
    lifecycle test before any test-server request.
14. Local/container environment: a compose-based panel + agent + ctunnel
    lab that runs the smoke path without the paid test servers, reusing
    `quantum-lab` scripts where they fit; log collection and cleanup
    automation included, as required before requesting test servers.
15. Observability basics: documented health endpoint checks for panel and
    agent, log rotation in the systemd units, and a support-bundle command
    that collects versions, unit status and recent logs with secrets
    redacted.

### Ownership

DevOps/release owns phases A–D as proposals and implementation PRs.
Decisions that stay with the senior manager / client: the protocol-module
visibility choice (A1), the `quantum` repository's status (§2.8), the
`v1.0.0` cut-over (C11), and any change to the publication rule. Final
merge to `main` and release promotion remain with the repository owner.

## 4. Verification of this mapping

Read directly for this document: all workflow files listed in §1.1, the
panel `install.sh` and README, the agent README and catalog installer
header, `quantum-release` README/`RELEASE-REQUESTS.md`/`build-release.sh`
and `next-version.sh` headers, `quantum-cores` README and conformance
header, `quantum-lab` README, and root/`docs`/`tests`/`scripts` listings of
every mapped repository. Not executed: any repository script, installer,
test suite or workflow; claims about runtime behaviour come from the
scripts' own headers and comments and should be confirmed by the phase-A/B
CI work before being relied on.
