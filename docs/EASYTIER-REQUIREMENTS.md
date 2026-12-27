# easytier Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the previous core requirement documents.

Evidence: `quantum-cores/easytier/MANIFEST.json` (easytier 2.7.1,
EasyTier/EasyTier, LGPL-3.0, 1 method, linux-amd64/arm64, L3,
userspace flag, IPv4+IPv6). Requirements marked "verify" are derived
and must be confirmed in the lab phase; they are not measured facts.
easytier is not in managed scope yet, and panel templates for it were
missing at phase-0 mapping. LGPL-3.0 distribution obligations are a
release decision, not assumed here (verify with employer).

## 1. Method

One method, easytier-mesh: L3 TUN overlay; peers join by
network-name + network-secret; carriers tcp/udp/wg/ws/wss/quic/
faketcp/ring; DHCP or static node IPs; public shared node /
external-node discovery; subnet export via proxy-networks;
config-server (udp/tcp/ws/wss) with easytier-web.

Mesh is not a point-to-point tunnel: panel modelling must represent
the overlay network and per-peer paths, not force it into a single
tunnel row (verify data model with Backend Go #2). Carrier choice is
typed config recorded in benchmark records.

## 2. Runtime requirements

- **Privilege:** L3 TUN needs CAP_NET_ADMIN and /dev/net/tun despite
  the userspace manifest flag (verify); faketcp carrier likely
  CAP_NET_RAW (verify). No kernel module expected.
- **Ports:** one allocated high port per node listener; carrier
  determines tcp vs udp.
- **Secrets:** network-secret, WireGuard keys, config-server tokens
  are secret material: never displayed, never in `failure_detail`,
  redacted in logs. network-name is config, not display data beyond
  method name (verify).
- **Discovery risk:** public shared nodes and external-node discovery
  can leak overlay membership and route traffic via third parties;
  managed scope defaults both off, enablement needs recorded
  decision (verify driver defaults).
- **Addressing:** DHCP vs static node IPs is typed config; overlay
  addresses are internal and never reach the browser (IP label
  rule); subnet export (proxy-networks) needs explicit allowlist,
  never implicit LAN exposure.
- **MTU:** TUN overlay overhead varies by carrier; `inner_mtu =
  path_mtu - overhead` per carrier must be measured in lab, manifest
  gives no overhead.

## 3. Health semantics per end

- `up` requires overlay joined, peer path established **and**
  data-plane observation to the peer, not TUN existence alone.
- Peer absent from mesh: `peer_unreachable`; network-secret
  mismatch: `auth_failed` if distinguishable, else
  `peer_unreachable` with scrubbed detail (verify).
- Some peers reachable, others not: `degraded` at network level with
  per-peer detail; relayed path (via third node) is `degraded` or
  `failover` per PR #40 semantics, never plain `up` (verify).
- Reconnect after `down` is `recovering` until data-plane check
  passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per peer path: wire/payload bytes, RTT, loss, reconnect count,
  uptime, direct vs relayed. Unmeasured `null` with reason, never
  `0`. Metrics only in `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted before leaving the agent;
  peer addresses never reach the browser.
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"easytier"` method_id 1, including per-peer degraded case.
2. Leak audit: no network-secret/keys/tokens, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate: catalog-visible, `can_enable:false` with
   `block_reason` until easytier's roadmap turn; missing panel
   template noted in the block reason.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per carrier, gated by the
readiness checklist. No server test was run here.

## 6. Open questions

- Mesh data model in panel (network + peer paths vs tunnel row).
- Public shared node / external-node policy for managed scope.
- config-server/easytier-web: in scope or panel-managed only.
- LGPL-3.0 distribution obligations for agent bundles.

## Appendix: evidence index

- `quantum-cores/easytier/MANIFEST.json`
- `docs/network-lab-status-data-contract.md` (PR #40)
- Previous core requirement documents (PR #56/#76/#80/#85/#91/#96/#99/#103)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
