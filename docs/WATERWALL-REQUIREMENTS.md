# waterwall Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the previous core requirement documents.

Evidence: `quantum-cores/waterwall/MANIFEST.json` (waterwall 1.6.0,
radkesvat/WaterWall, MPL-2.0, 18 methods, linux-amd64/arm64, all L4,
userspace, IPv4+IPv6). Requirements marked "verify" are derived and
must be confirmed in the lab phase; they are not measured facts.
waterwall is not in managed scope yet.

## 1. Methods and composition

Carriers (needs port): quic (Chromium quiche), kcp, enet, wireguard.
Protocol tunnels: reality, trojan, vless, vmess. Camouflage shapes:
rtmp, gns, bgp4, http, fake-tcp (raw-ip), obfuscator (JunkDatagram +
Disturber), connection-fisher (decoy pair). Layers: socks5 ingress/
egress, connection-stripe (multi-path split), mux (stream
multiplexing).

WaterWall composes node chains: a panel "method" is a chain recipe,
not a single protocol. Panel must store the exact chain as typed
config and benchmark records must name the full chain; comparing a
bare carrier against a composed chain is invalid (verify driver
chain generation). Chain length needs a typed bound.

## 2. Runtime requirements

- **Privilege:** manifest says userspace for all 18; fake-tcp over
  raw-ip likely needs CAP_NET_RAW despite userspace flag (verify).
  No kernel module expected.
- **Ports:** carrier methods need one allocated high port; layers
  ride the carrier. socks5 ingress needs a local proxy port.
- **Secrets:** REALITY keys, trojan/vless/vmess credentials,
  WireGuard keys, TLS certs are secret material: never displayed,
  never in `failure_detail`, redacted in logs.
- **Camouflage honesty:** rtmp/gns/bgp4/http shapes are traffic
  shaping, not real protocol endpoints; panel copy must not claim
  media/BGP service. bgp4 shape must never be routable to real BGP
  peers (verify config pinning).
- **Multi-path:** connection-stripe splits across paths; per-path
  health is required before the tunnel can report `up` vs
  `degraded` honestly (verify observability).
- **Obfuscator cost:** JunkDatagram/Disturber add wire bytes and CPU;
  benchmark records overhead as measured, manifest gives none.

## 3. Health semantics per end

- `up` requires chain established end-to-end **and** data-plane
  observation, not process existence alone.
- Carrier UDP blocked: `down`/`peer_unreachable`/`timeout`; REALITY/
  trojan auth failure: `auth_failed` if distinguishable (verify).
- One stripe path down with others carrying traffic: `degraded`,
  not `up`; all paths down: `down`.
- Reconnect after `down` is `recovering` until data-plane check
  passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, connections, RTT, loss (UDP
  carriers), reconnect count, uptime; per-path where stripe is used.
  Unmeasured `null` with reason, never `0`. Metrics only in
  `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted before leaving the agent.
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"waterwall"` method_id 1-18.
2. Leak audit: no keys/credentials/certs, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate: catalog-visible, `can_enable:false` with
   `block_reason` until waterwall's roadmap turn.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per method group, gated by the
readiness checklist. No server test was run here.

## 6. Open questions

- Chain recipe model: fixed recipes vs free composition in panel.
- fake-tcp privilege contract (CAP_NET_RAW).
- connection-stripe per-path metrics availability.
- bgp4/http camouflage naming in operator UI.

## Appendix: evidence index

- `quantum-cores/waterwall/MANIFEST.json`
- `docs/network-lab-status-data-contract.md` (PR #40)
- Previous core requirement documents (PR #56/#76/#80/#85/#91/#96/#99)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
