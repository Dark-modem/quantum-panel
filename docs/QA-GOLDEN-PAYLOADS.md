# QA Golden Payloads: Tunnel / Core / Benchmark Status

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical references: `docs/network-lab-status-data-contract.md` (PR #40,
merged) and `docs/STATUS-DATA-CONTRACT.md` (PR #36). Where this document
and PR #40 differ, PR #40 wins.

Purpose: golden payloads QA can assert against API responses and page
rendering without lab servers. Every payload uses only canonical enums,
carries `observed_at` (RFC 3339 UTC) and `source`, shows endpoints as
datacenter/country labels only, and contains no secret material.
Timestamps and IDs below are fixtures, not measurements.

## 1. Tunnel payloads (`tunnel.status`)

Required fields: `id`, `topology_id`, `core`, `method_id`, `role`,
`status`, `observed_at`, `source`; `failure_cause` when `down` or
`degraded`. Metrics only when `up`/`degraded`/`failover`; unmeasured
metrics are `null` with reason, never `0`.

```json
{"id":101,"topology_id":7,"core":"ctunnel","method_id":13,
 "role":"primary","status":"up","observed_at":"2026-12-27T12:00:00Z",
 "source":"agent","endpoint_label":"DE / Frankfurt",
 "metrics":{"rtt_ms":84,"jitter_ms":3,"packet_loss_pct":0.1,
 "throughput_mbps":412.5}}
{"id":102,"topology_id":7,"core":"ctunnel","method_id":13,
 "role":"backup","status":"failover","observed_at":"2026-12-27T12:00:00Z",
 "source":"agent","endpoint_label":"NL / Amsterdam",
 "metrics":{"rtt_ms":97,"jitter_ms":5,"packet_loss_pct":0.4,
 "throughput_mbps":301.0}}
{"id":103,"topology_id":7,"core":"ctunnel","method_id":27,
 "role":"primary","status":"degraded","failure_cause":"packet_loss_breach",
 "failure_detail":"loss above threshold","observed_at":"2026-12-27T12:00:00Z",
 "source":"panel_probe","endpoint_label":"IR / Tehran",
 "metrics":{"rtt_ms":140,"jitter_ms":18,"packet_loss_pct":6.2,
 "throughput_mbps":88.0}}
{"id":104,"topology_id":7,"core":"ctunnel","method_id":27,
 "role":"primary","status":"down","failure_cause":"peer_unreachable",
 "observed_at":"2026-12-27T12:00:00Z","source":"agent",
 "endpoint_label":"IR / Tehran","metrics":null}
{"id":105,"topology_id":7,"core":"ctunnel","method_id":1,
 "role":"primary","status":"provisioning",
 "observed_at":"2026-12-27T12:00:00Z","source":"agent",
 "endpoint_label":"DE / Frankfurt","metrics":null}
{"id":106,"topology_id":7,"core":"ctunnel","method_id":1,
 "role":"backup","status":"recovering",
 "observed_at":"2026-12-27T12:00:00Z","source":"agent",
 "endpoint_label":"NL / Amsterdam","metrics":null}
{"id":107,"topology_id":7,"core":"ctunnel","method_id":1,
 "role":"backup","status":"disabled",
 "observed_at":"2026-12-27T12:00:00Z","source":"agent",
 "endpoint_label":"NL / Amsterdam","metrics":null}
{"id":108,"topology_id":7,"core":"ctunnel","method_id":1,
 "role":"primary","status":"unknown","observed_at":null,
 "source":"agent","endpoint_label":"DE / Frankfurt","metrics":null}
```

Assertions: every enum value renders in Persian RTL and English;
`down`/`degraded` without `failure_cause` fails; metrics present in
`provisioning`/`down`/`disabled`/`unknown` fails; past `stale_after_s`
(30 s) the payload renders stale with age and status falls back to
`unknown`.

## 2. Core payloads (`core.status`)

Required fields: `core`, `version`, `platform`, `status`, `methods[]`
(id, name, overhead bytes from the manifest), `observed_at`.
`failure_cause` required when `error`.

```json
{"core":"ctunnel","version":"2.0.0","platform":"linux-amd64",
 "status":"running","observed_at":"2026-12-27T12:00:00Z",
 "methods":[{"id":13,"name":"wireguard","overhead":60}]}
{"core":"ctunnel","version":"2.0.0","platform":"linux-arm64",
 "status":"available","observed_at":"2026-12-27T12:00:00Z","methods":[]}
{"core":"ctunnel","version":"2.0.0","platform":"linux-amd64",
 "status":"installing","observed_at":"2026-12-27T12:00:00Z","methods":[]}
{"core":"ctunnel","version":"2.0.0","platform":"linux-amd64",
 "status":"installed","observed_at":"2026-12-27T12:00:00Z","methods":[]}
{"core":"ctunnel","version":"2.0.0","platform":"linux-amd64",
 "status":"error","failure_cause":"config_invalid",
 "failure_detail":"checksum mismatch","observed_at":"2026-12-27T12:00:00Z",
 "methods":[]}
{"core":"ctunnel","version":"2.0.0","platform":"linux-arm64",
 "status":"unavailable","observed_at":"2026-12-27T12:00:00Z","methods":[]}
```

Assertions: method overhead matches `quantum-cores/ctunnel/MANIFEST.json`
for all 49 methods; no artifact URL with credentials; at most a short
checksum prefix; `running` only while a tunnel using the core is
`up`/`degraded`/`failover`.

## 3. Benchmark payloads (`benchmark.status`)

Per-method metrics are nullable; a method that did not run is
`not_executed` with reason and `null` metrics, never `0`. The
recommendation is labelled as a recommendation, never applied.

```json
{"id":55,"status":"completed","observed_at":"2026-12-27T12:00:00Z",
 "topology_label":"IR / Tehran - DE / Frankfurt",
 "results":[{"method_id":13,"download_mbps":412.5,"upload_mbps":380.0,
   "rtt_ms":{"avg":84,"min":79,"max":96},
   "jitter_ms":{"idle":2,"under_load":6},
   "packet_loss_pct":{"idle":0.0,"under_load":0.3},
   "recovery_time_s":4.2,"cpu_pct":31,"ram_mb":128,"score":0.91,
   "recommended":true,"failure_cause":null,"repetitions":3,
   "observed_at":"2026-12-27T12:00:00Z"}]}
{"id":56,"status":"partial","observed_at":"2026-12-27T12:00:00Z",
 "topology_label":"IR / Tehran - DE / Frankfurt",
 "results":[{"method_id":27,"download_mbps":null,"upload_mbps":null,
   "rtt_ms":null,"jitter_ms":null,"packet_loss_pct":null,
   "recovery_time_s":null,"cpu_pct":null,"ram_mb":null,"score":null,
   "recommended":false,"failure_cause":"method_unsupported",
   "repetitions":0,"observed_at":null}]}
{"id":57,"status":"failed","failure_cause":"timeout",
 "observed_at":"2026-12-27T12:00:00Z","results":[]}
{"id":58,"status":"queued","observed_at":"2026-12-27T12:00:00Z","results":[]}
{"id":59,"status":"running","observed_at":"2026-12-27T12:00:00Z",
 "results":[],"partial":true}
{"id":60,"status":"not_executed","failure_cause":"unknown",
 "failure_detail":"lab servers not provisioned",
 "observed_at":"2026-12-27T12:00:00Z","results":[]}
```

Assertions: `partial` run with a `0` metric for an unrun method fails;
`recommended:true` without employer approval must not change any tunnel;
applying a winner is not a UI action until approval exists.

## 4. Forbidden-data leak audit

No tunnel/core/benchmark API response or page payload may contain:

- IP addresses in any field (datacenter/country labels only, until a
  masking rule is approved);
- passwords, tokens, private keys, shared secrets, agent key hashes,
  enroll-token hashes, tunnel pairing tokens, core/engine param
  secrets, signing-key material (only `key_configured: boolean`);
- full credential-bearing URLs, raw config files, unmasked peer
  credentials, panel host identity;
- unscrubbed logs or `failure_detail` containing any of the above;
- sentinel metric values (e.g. `latency_ms:-1`) or `0` for unmeasured
  metrics.

Audit method: serialize each golden payload plus one live-shaped
response per page, scan keys and string values against the list above,
and fail on any match. This is PR #40 scenario S10; it must pass before
any skeleton page is called done.

## 5. Not run

No server/lab test was run for this document. Golden payloads are
fixtures for contract tests; live endpoint behaviour against them is
not verified here.
