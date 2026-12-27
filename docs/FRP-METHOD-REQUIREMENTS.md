# frp Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as `docs/CTUNNEL-METHOD-REQUIREMENTS.md` (PR #56, merged).

Evidence: `quantum-cores/frp/MANIFEST.json` (frp 0.61.1, upstream
fatedier/frp, Apache-2.0, linux-amd64/arm64, 16 methods, all L4,
userspace, needs_port) and the existing agent frp driver. Requirements
marked "verify" are derived from those fields and must be confirmed in
the lab phase; they are not measured facts. frp is next after ctunnel
in the core roadmap; it is not yet in managed scope.

## 1. Method groups

| Group | Methods | Transport | Notes |
|---|---|---|---|
| proxy | proxy-tcp, proxy-udp, proxy-http, proxy-https, proxy-tcpmux, proxy-stcp, proxy-xtcp, proxy-sudp | tcp/udp, tcp+tls, udp+p2p | proxy-tcp is the current driver's only shape (manifest) |
| visitor | visitor-stcp, visitor-xtcp, visitor-sudp | tcp/udp, udp+p2p | visitor end binds a local port |
| transport | transport-tcp, transport-kcp, transport-quic, transport-websocket, transport-wss | tcp/udp, tcp+tls | client-server control+data channel |

All 16 methods: layer L4, userspace, needs a port, IPv4+IPv6.

## 2. Runtime requirements

- **Privilege:** userspace process on both ends; no root, kernel module
  or raw socket expected (verify). Binding a low port (<1024) would
  need privilege or CAP_NET_BIND_SERVICE; panel should allocate high
  ports (verify current driver allocation).
- **Ports:** one server bind port for the control channel plus one
  remote port per proxy (verify per method). Visitor methods bind a
  local port on the visitor end instead of a remote port.
- **Direction:** frp client dials the server; which datacenter side
  runs server vs client is a topology decision (verify against panel
  model: Iran side vs abroad side reachability).
- **Secrets:** auth token and stcp/sudp secretKey are secret material:
  never displayed, never in `failure_detail`, stored like other core
  param secrets. proxy-https/transport-wss TLS material likewise.
- **xtcp:** P2P hole punching depends on NAT type on both ends; failure
  to punch must surface as a typed cause, with fallback to a relayed
  method only by operator/benchmark decision, never silently (verify).
- **Overhead/MTU:** L4 proxying has no fixed byte overhead in the
  manifest; benchmark must state transport (tcp/kcp/quic/ws/wss) and
  measured throughput/loss rather than an MTU bound (verify).

## 3. Health semantics per end

- `up` requires the control channel connected **and** a data-plane
  observation through the proxy (traffic or probe), not process
  existence alone.
- Server end up, client disconnected: `down` with
  `failure_cause=peer_unreachable`; client connected, proxy port not
  accepting: `degraded` or `down` with `process_died`/`timeout`
  (verify which the driver can distinguish).
- Auth/token mismatch: `down` with `auth_failed`; invalid proxy
  config: `config_invalid`; xtcp punch failure: `peer_unreachable`
  or `timeout` (verify), never `link_down` without link evidence.
- Restart/reconnect after `down` is `recovering` until the data-plane
  check passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, connections, RTT, loss (UDP/KCP/
  QUIC), reconnect count, uptime; unmeasured values `null` with
  reason, never `0`. Metrics display only in
  `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted (token, secretKey, TLS material)
  before leaving the agent; `failure_detail` scrubbed the same way.
- Errors map to the PR #40 `failure_cause` taxonomy; free text never
  replaces the machine-readable cause.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"frp"` and each method_id 1-16; every enum value renders.
2. Leak audit: no token/secretKey/TLS material, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate: until frp's roadmap turn, catalog-visible with
   `can_enable:false` and a `block_reason`; enabling must not start a
   process.
4. Stale/`unknown` rendering past `stale_after_s`, metrics never as
   current zeros.

Lab-phase scenarios follow PR #40 S1-S10 adapted per method group,
gated by the readiness checklist. No server test was run here.

## 6. Open questions

- Server/client side assignment per topology direction.
- Port allocation range and collision handling across proxies.
- xtcp fallback policy and its typed failure cause.
- Whether http/https vhost methods are in panel scope at all.

## Appendix: evidence index

- `quantum-cores/frp/MANIFEST.json` - 16 methods, version 0.61.1,
  Apache-2.0, amd64/arm64 assets.
- `docs/network-lab-status-data-contract.md` (PR #40) - canonical
  enums, failure taxonomy, freshness, S1-S10.
- `docs/CTUNNEL-METHOD-REQUIREMENTS.md` (PR #56) - template.
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) - golden payloads/leak audit.
