# chisel + wstunnel Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the ctunnel/frp/backhaul-rathole documents.

Evidence: `quantum-cores/chisel/MANIFEST.json` (chisel 1.10.1,
jpillora/chisel, MIT, 1 method) and `quantum-cores/wstunnel/MANIFEST.json`
(wstunnel 10.1.9, erebe/wstunnel, BSD-3-Clause, 2 methods); both
linux-amd64/arm64, L4, userspace, needs_port, IPv4+IPv6. Requirements
marked "verify" are derived and must be confirmed in the lab phase;
they are not measured facts. Neither core is in managed scope yet.

## 1. Methods

| Core | ID | Method | Transport | Shape |
|---|---|---|---|---|
| chisel | 1 | reverse-tcp | tcp (HTTP/WS carrier) | remote_port binds on the foreign end, forwards to the Iran-local target |
| wstunnel | 1 | reverse-tcp | tcp (WebSocket carrier) | same reverse shape |
| wstunnel | 2 | reverse-udp | udp (WebSocket carrier) | remote_udp_port binds on the foreign end |

Both cores are reverse port-forwarders: the Iran-side client dials out
to the foreign server, and the listening port lives on the foreign end.

## 2. Runtime requirements

- **Privilege:** userspace both ends; no root/kernel/raw socket
  expected (verify). Panel allocates high ports for carrier and
  remote binds.
- **Ports:** one carrier port on the foreign server plus one
  remote_port (and remote_udp_port for wstunnel UDP) per tunnel;
  collision handling across tunnels required (verify allocation).
- **Carrier:** HTTP/WebSocket upgrade must survive the path between
  datacenters; TLS variant and SNI/host behaviour are config, not
  display data (verify driver options). Proxy/CDN traversal claims
  need lab evidence, not assumption.
- **Secrets:** auth credentials/tokens and any TLS material are secret:
  never displayed, never in `failure_detail`, redacted in logs.
- **UDP (wstunnel):** session idle-timeout semantics; silence is not
  automatically `down` (verify). UDP-over-WS head-of-line behaviour
  under loss is a benchmark question (verify).

## 3. Health semantics per end

- `up` requires carrier connected **and** data-plane observation
  through the remote port, not process existence alone.
- Foreign server up, Iran client absent: `down`/`peer_unreachable`.
  Carrier up, target refusing: `degraded`/`down` with `timeout` or
  `process_died` (verify distinguishability).
- Auth mismatch: `auth_failed`; bad remote/bind config:
  `config_invalid`; carrier blocked by path filtering:
  `peer_unreachable`/`timeout`, never `link_down` without evidence.
- Reconnect after `down` is `recovering` until the data-plane check
  passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, connections/sessions, RTT, loss
  (UDP), reconnect count, uptime; unmeasured `null` with reason,
  never `0`. Metrics only in `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted before leaving the agent.
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"chisel"` method_id 1 and `core:"wstunnel"` method_id 1-2.
2. Leak audit: no credentials/TLS material, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate: catalog-visible, `can_enable:false` with
   `block_reason` until each core's roadmap turn.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per method, gated by the readiness
checklist. No server test was run here.

## 6. Open questions

- TLS/SNI options exposed by the drivers and their display rules.
- Remote port allocation range and collision policy.
- wstunnel UDP idle-timeout and loss behaviour under benchmark.
- Whether chisel gains UDP/SOCKS shapes in panel scope later.

## Appendix: evidence index

- `quantum-cores/chisel/MANIFEST.json`, `quantum-cores/wstunnel/MANIFEST.json`
- `docs/network-lab-status-data-contract.md` (PR #40)
- ctunnel/frp/backhaul-rathole requirement documents (PR #56/#76/#80)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
