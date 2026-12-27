# hysteria + naive Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the previous core requirement documents.

Evidence: `quantum-cores/hysteria/MANIFEST.json` (hysteria 2.14.0,
apernet/hysteria, MIT, 2 methods) and `quantum-cores/naive/MANIFEST.json`
(naive 154.0.8037.49-5, klzgrad/naiveproxy, BSD-3-Clause, 1 method);
both linux-amd64/arm64, L4, userspace, IPv4+IPv6. Requirements marked
"verify" are derived and must be confirmed in the lab phase; they are
not measured facts. Neither core is in managed scope yet.

## 1. Methods

| Core | ID | Method | Transport | Overhead | Notes |
|---|---|---|---|---|---|
| hysteria | 1 | hysteria2 | udp (QUIC) | 72 B | bruteforce-resistant proxy, v2 protocol |
| hysteria | 2 | salamander | udp | 80 B | password-encrypted QUIC obfuscation layer; no own port |
| naive | 1 | naive-http2 | tcp+tls | - | HTTP/2 CONNECT over Chromium net stack; padding, insecure-concurrency 1-16 |

naive ships the client binary only per manifest: the server half is a
sing-box naive inbound or the klzgrad/forwardproxy Caddy fork per the
D2 wiring spec. That cross-core dependency must be explicit in panel
modelling, not hidden inside a single-core toggle (verify).

## 2. Runtime requirements

- **Privilege:** userspace both ends; no root/kernel/raw socket
  expected (verify). Panel allocates high ports.
- **Ports:** hysteria2 one UDP port; salamander rides it. naive one
  TCP/TLS port on the server half plus a local proxy port client-side
  (verify driver shape).
- **Secrets:** hysteria auth password, salamander password, TLS
  certs/keys, naive credentials are secret material: never displayed,
  never in `failure_detail`, redacted in logs.
- **TLS:** hysteria2 and naive need a valid-cert server identity;
  cert provisioning/renewal is an operational requirement, and
  insecure skip-verify must never be a silent default (verify).
- **Bandwidth behaviour:** hysteria2 congestion/brutal mode can
  saturate links; panel config needs typed up/down bounds and
  benchmark must record them (verify driver params).
- **naive concurrency:** insecure-concurrency 1-16 is typed config
  with bounds; padding behaviour is part of method identity in
  benchmark records (verify).

## 3. Health semantics per end

- `up` requires QUIC/TLS session established **and** data-plane
  observation through the proxy, not process existence alone.
- UDP path blocked/filtered: `down`/`peer_unreachable` or `timeout`;
  salamander password mismatch presents as silence, mapped to
  `auth_failed` only if distinguishable, else `peer_unreachable`
  with scrubbed detail (verify).
- Cert expired/invalid: `auth_failed` or `config_invalid` (verify);
  naive server half absent (sing-box/Caddy not running):
  `peer_unreachable`, with dependency named in detail.
- Reconnect after `down` is `recovering` until data-plane check
  passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, connections, RTT, loss, reconnect
  count, uptime; overhead from manifest (72/80 B) stated in benchmark
  records. Unmeasured `null` with reason, never `0`. Metrics only in
  `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted before leaving the agent.
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"hysteria"` method_id 1-2 and `core:"naive"` method_id 1.
2. Leak audit: no passwords/certs/credentials, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate: catalog-visible, `can_enable:false` with
   `block_reason` until each core's roadmap turn; naive dependency
   on its server half shown in the block reason.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per method, gated by the readiness
checklist. No server test was run here.

## 6. Open questions

- naive server-half choice: sing-box inbound vs forwardproxy Caddy.
- Cert provisioning/renewal ownership for both cores.
- hysteria2 bandwidth bounds policy in panel config.
- salamander failure distinguishability for `auth_failed`.

## Appendix: evidence index

- `quantum-cores/hysteria/MANIFEST.json`, `quantum-cores/naive/MANIFEST.json`
- `docs/network-lab-status-data-contract.md` (PR #40)
- Previous core requirement documents (PR #56/#76/#80/#85/#91/#96)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
