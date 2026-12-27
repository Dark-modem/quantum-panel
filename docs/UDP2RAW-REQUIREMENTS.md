# udp2raw Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the previous core requirement documents. udp2raw is
the last core in the roadmap.

Evidence: `quantum-cores/udp2raw/MANIFEST.json` (udp2raw 20230206.0,
wangyu-/udp2raw, MIT, 4 methods, linux-amd64 only - no arm64 asset,
L4, userspace flag, IPv4+IPv6). Requirements marked "verify" are
derived and must be confirmed in the lab phase; they are not measured
facts. udp2raw is not in managed scope yet. The 2023 upstream version
and amd64-only asset are supply-chain/architecture risks to record,
not silently inherit (verify maintenance status).

## 1. Methods

| ID | Method | Transport | Port | Notes |
|---|---|---|---|---|
| 1 | faketcp | raw-ip | yes | UDP disguised as raw TCP SYN/ACK/FIN; companion mode |
| 2 | easyfaketcp | raw-ip | yes | faketcp with TCP dummy socket |
| 3 | udp-raw | raw-ip | yes | raw UDP, no disguise, lowest overhead |
| 4 | icmp | icmp | no | UDP disguised as ICMP echo; sealed-carrier shape |

udp2raw is a carrier companion: it wraps another core's UDP (e.g.
WireGuard/hysteria) rather than terminating tunnels itself. Panel
modelling must pair it with the inner core; benchmark records name
both layers (verify driver pairing).

## 2. Runtime requirements

- **Privilege:** raw sockets need CAP_NET_RAW (and likely root in
  practice) despite the userspace manifest flag (verify); icmp mode
  may need sysctl `ping_group_range` or CAP_NET_RAW (verify).
- **Kernel/firewall interaction:** faketcp needs iptables rules to
  drop kernel RSTs for the fake connection; rule install/removal
  must be atomic with tunnel lifecycle and cleaned up on stop/crash
  (verify driver). easyfaketcp dummy socket changes that contract.
- **Ports:** allocated high port for raw modes; icmp has no port,
  so multi-tunnel icmp on one host needs an identity scheme
  (verify).
- **Secrets:** udp2raw key/password is secret material: never
  displayed, never in `failure_detail`, redacted in logs.
- **Architecture:** amd64 only; arm64 agents report
  `method_unsupported`/`can_enable:false` with reason, never a
  silent install failure.
- **MTU:** raw/IP/ICMP overhead per mode measured in lab; manifest
  gives none. Inner core MTU must account for both layers.

## 3. Health semantics per end

- `up` requires inner-core data-plane observation through the
  carrier, not udp2raw process existence alone.
- Raw protocol filtered by path/provider: `down`/
  `peer_unreachable`/`timeout`; missing privilege or iptables
  failure: `config_invalid` until a typed permission cause exists.
- Carrier up but inner core down is the inner tunnel's status, with
  carrier state as detail, never `up`.
- Reconnect after `down` is `recovering` until data-plane check
  passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes at both layers, RTT, loss,
  reconnect count, uptime. Unmeasured `null` with reason, never
  `0`. Metrics only in `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted before leaving the agent.
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"udp2raw"` method_id 1-4, including arm64 unsupported case.
2. Leak audit: no key/password, no IP addresses (datacenter/country
   labels only) in any payload (PR #40 S10).
3. Capability gate: catalog-visible, `can_enable:false` with
   `block_reason` until udp2raw's roadmap turn.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per method, gated by the
readiness checklist. No server test was run here.

## 6. Open questions

- Upstream maintenance (2023 version) and arm64 build decision.
- iptables rule ownership/cleanup contract with the agent.
- icmp multi-tunnel identity on one host.
- Inner-core pairing list for managed scope.

## Appendix: evidence index

- `quantum-cores/udp2raw/MANIFEST.json`
- `docs/network-lab-status-data-contract.md` (PR #40)
- Previous core requirement documents (PR #56/#76/#80/#85/#91/#96/#99/#103/#105)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
