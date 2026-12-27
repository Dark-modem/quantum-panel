# backhaul + rathole Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the ctunnel (PR #56) and frp (PR #76) documents.

Evidence: `quantum-cores/backhaul/MANIFEST.json` (backhaul 0.7.2,
Musixal/Backhaul, AGPL-3.0, 8 methods) and
`quantum-cores/rathole/MANIFEST.json` (rathole 0.5.0, rapiz1/rathole,
Apache-2.0, 6 methods); both linux-amd64/arm64, all L4, userspace,
needs_port. Requirements marked "verify" are derived from those fields
and must be confirmed in the lab phase; they are not measured facts.
Neither core is in managed scope yet; roadmap order is ctunnel, frp,
then backhaul/rathole.

## 1. Methods

backhaul (IPv4 only per manifest):

| ID | Method | Transport | Notes |
|---|---|---|---|
| 1 | tcp | tcp | plain TCP reverse tunnel; accept_udp adds UDP-over-TCP |
| 2 | tcpmux | tcp | SMUX-multiplexed (mux_con/mux_version/framesize/buffers) |
| 3 | ws | tcp | HTTP-upgrade websocket; edge_ip CDN dial supported |
| 4 | wss | tcp+tls | websocket over TLS; tls_cert/tls_key mandatory server-side |
| 5 | wsmux | tcp | SMUX over websocket |
| 6 | wssmux | tcp+tls | SMUX over websocket+TLS |
| 7 | udp | udp | native UDP carrier; server binds UDP, client dials |
| 8 | udp-over-tcp | tcp | UDP sessions encapsulated over TCP-family carrier |

rathole (IPv4+IPv6 per manifest):

| ID | Method | Transport | Notes |
|---|---|---|---|
| 1 | tcp-service | tcp | reverse TCP forwarding |
| 2 | udp-service | udp | reverse UDP forwarding per service |
| 3 | noise | tcp | Noise_NK_25519_ChaChaPoly_BLAKE2s encrypted carrier |
| 4 | tcp-carrier | tcp | plain TCP carrier |
| 5 | tls-carrier | tcp+tls | operator cert/key required on both ends |
| 6 | websocket-carrier | tcp | plain ws, or TLS via the TLS block |

## 2. Runtime requirements

Common: userspace process both ends; no root, kernel module or raw
socket expected (verify). One carrier/bind port plus one forwarded
port per service (verify per core); panel allocates high ports to
avoid privilege. Client dials server; which datacenter side is server
is a topology decision (verify reachability Iran vs abroad).

backhaul specifics:

- IPv4 only per manifest: an IPv6-only endpoint is
  `method_unsupported`, surfaced before enablement (verify).
- wss/wssmux need server-side tls_cert/tls_key: secret material, never
  displayed or in `failure_detail`.
- ws edge_ip CDN dial: the dialed edge differs from the origin; health
  must probe through the tunnel, not the edge (verify).
- SMUX parameters (mux_con, framesize, buffers) are typed config with
  bounds, not free text (verify driver validation).

rathole specifics:

- noise carrier keys and tls-carrier cert/key on both ends are secret
  material with the same handling as above.
- Per-service token (verify) is secret; service name is displayable.
- UDP service sessions need idle-timeout semantics in health: no
  traffic is not automatically `down` (verify).

## 3. Health semantics per end

- `up` requires carrier connected **and** data-plane observation
  through a forwarded port, not process existence alone.
- Carrier up, forwarded port refusing: `degraded`/`down` with
  `process_died` or `timeout` (verify distinguishability).
- Peer absent: `down`/`peer_unreachable`; token/key mismatch:
  `auth_failed`; bad mux/TLS config: `config_invalid`; IPv6-only
  endpoint for backhaul: `method_unsupported`.
- Reconnect after `down` is `recovering` until the data-plane check
  passes; recovery time recorded (PR #40 S3). Never claim `link_down`
  without link evidence.

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, connections/sessions, RTT, loss
  (UDP carriers), reconnect count, uptime; unmeasured `null` with
  reason, never `0`. Metrics only in `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted (tokens, keys, TLS material)
  before leaving the agent; `failure_detail` scrubbed the same way.
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"backhaul"` method_id 1-8 and `core:"rathole"` method_id 1-6.
2. Leak audit: no tokens/keys/TLS material, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate: catalog-visible, `can_enable:false` with
   `block_reason` until each core's roadmap turn.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per method, gated by the readiness
checklist. No server test was run here.

## 6. Open questions

- Server/client side assignment per topology direction, both cores.
- backhaul IPv6 roadmap vs manifest v4-only constraint.
- Port allocation/collision handling across services.
- rathole UDP session idle-timeout health semantics.

## Appendix: evidence index

- `quantum-cores/backhaul/MANIFEST.json`, `quantum-cores/rathole/MANIFEST.json`
- `docs/network-lab-status-data-contract.md` (PR #40)
- `docs/CTUNNEL-METHOD-REQUIREMENTS.md` (PR #56), frp document (PR #76)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
