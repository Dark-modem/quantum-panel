# ctunnel Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40); this document adds per-family runtime requirements for the
49 ctunnel methods and maps them onto that contract. Where they differ,
PR #40 wins.

Evidence: `quantum-cores/ctunnel/MANIFEST.json` (ctunnel 2.0.0, 49
methods with family/layer/transport/overhead/needs_port/userspace) and
the agent driver `quantum-agent/internal/agent/ctunnel_driver.go`.
Requirements below marked "verify" are derived from those fields and
must be confirmed in the lab phase; they are not measured facts.

## 1. Method families

| Family | Methods | Layer | Transport | Userspace | Port | Overhead (B) |
|---|---|---|---|---|---|---|
| kernel-l3 | 16: 6to4, 6to4-gre, sit, ipip, gre, ip6gre, ipip6, ip6ip6, wireguard, xfrm-ipsec, fou-gre, gue-ipip, ecmp-lanes, bareudp, xgre, xgre-ip | L3 | raw-ip (12), udp (4) | 0/16 | 4/16 | 20-64 |
| kernel-l2 | 7: eoip, gretap, ip6gretap, vxlan, geneve, l2tpv3, etherip | L2 | raw-ip (5), udp (2) | 2/7 | 2/7 | 36-58 |
| udp-crypt | 11: dtls-1.3, quic-v1, srtp-direct, wg-stealth, rudp-fec, dnscrypt-udp, ntp-direct, openvpn-dco, stun-turn, gtp-u, esp-udp | L3 | udp | 11/11 | 11/11 | 57-66 |
| reverse-l4 | 9: tcp, tcpmux, pck, ws, wsmux, wss, wssmux, udp, udpmux | L4 | tcp (7), udp (2) | 9/9 | 9/9 | 0 (stream) |
| gaming | 4: game-udp, game-fec, game-dup, game-kcp | L3/L4 | udp | 4/4 | 4/4 | 0-56 |
| stealth | 2: faketcp, icmp | L3 | tcp, icmp | 2/2 | 1/2 | 53-82 |

## 2. Runtime requirements per family

- **kernel-l3 / kernel-l2 (kernel methods):** require privilege to
  create tunnel interfaces and routes (root or CAP_NET_ADMIN; verify
  per method) and the matching kernel support (SIT/GRE/IPIP/VXLAN/
  GENEVE/L2TPv3/XFRM modules or built-ins; verify). Raw-IP methods need
  no port but need the IP protocol itself to pass between datacenters;
  a filtered protocol is indistinguishable from a dead peer without a
  data-plane probe. L2 methods additionally carry Ethernet framing:
  broadcast/loop risk must be bounded before enablement (verify).
- **udp-crypt / gaming:** userspace process plus one UDP port per
  tunnel end; NAT/firewall must pass that port both ways (verify
  direction: which end dials). Gaming methods trade bandwidth for
  latency (FEC/duplication): benchmark must record the multiplier, not
  only throughput.
- **reverse-l4:** userspace, TCP/UDP port, reverse dial direction
  (verify which side initiates per method); wss variants need TLS
  material handled as secret, never displayed.
- **stealth:** faketcp needs raw-socket privilege (verify CAP_NET_RAW);
  icmp needs ICMP to pass and may need sysctl permission for
  unprivileged ping sockets (verify).

Common to all: overhead from the manifest drives inner MTU
(`inner_mtu = path_mtu - overhead`); the panel must not offer an inner
MTU above that bound, and benchmark results must state the MTU used.
Method identity is `(core, method_id)` from the manifest; display name
and overhead come from the manifest, not from panel-side copies.

## 3. Health semantics per end

- `up` requires a data-plane observation (traffic or probe through the
  tunnel), not merely interface/process existence. Kernel methods:
  interface up + counters moving or probe reply. Userspace methods:
  process alive + peer handshake/session + probe.
- One end `up` and the other silent is `degraded` or `down` with
  `failure_cause=peer_unreachable`, never `up` on both pages.
- Missing privilege/module at start: `down` (or core `error`) with
  `failure_cause=config_invalid` until a typed permission cause exists;
  `failure_detail` names the missing capability, scrubbed of secrets.
- Filtered raw-IP protocol / blocked port: `down` with
  `peer_unreachable` or `timeout`; the contract must not claim
  `link_down` without evidence the link itself is down.
- Restart after `down` is `recovering` until the data-plane check
  passes again; elapsed recovery time is recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, packets, loss, RTT, jitter,
  reconnect count, uptime; unmeasured values are `null` with reason,
  never `0`. Metrics display only in `up`/`degraded`/`failover`.
- Logs are per-instance structured records with secret redaction
  (keys, tokens, TLS material, config secrets) before leaving the
  agent; `failure_detail` follows the same scrubbing.
- Errors map to the PR #40 `failure_cause` taxonomy; free text never
  replaces the machine-readable cause.

## 5. QA verification checklist (no server needed)

Golden payloads QA can assert without lab servers:

1. Tunnel payload for each `tunnel.status` value, with `observed_at`,
   `source`, and `failure_cause` present exactly when required.
2. Core payload for each `core.status` value; methods list carries
   manifest id/name/overhead for ctunnel's 49 methods.
3. Benchmark payloads: `completed`, `partial` (one method
   `not_executed`/`method_unsupported`, metrics `null`), `failed`.
4. Leak audit: no payload contains IP addresses (datacenter/country
   labels only), tokens, key hashes, secrets, or credential URLs.
5. Stale payload: past `stale_after_s`, tunnel renders stale/`unknown`
   with age, metrics marked stale, never as current zeros.

Lab-phase scenarios remain PR #40 S1-S10 plus the ctunnel matrix
P0/P1/P2, gated by the readiness checklist. No server test was run for
this document.

## 6. Open questions

- Typed permission `failure_cause` (root/module/raw-socket) vs reusing
  `config_invalid`.
- Which end dials for udp-crypt/gaming/reverse-l4, per method.
- Degraded thresholds per family (loss/jitter/RTT), global or per
  method (PR #40 section 7.3).
- L2 broadcast containment requirements before kernel-l2 enablement.

## Appendix: evidence index

- `quantum-cores/ctunnel/MANIFEST.json` - 49 methods, family/layer/
  transport/overhead/needs_port/userspace fields, version 2.0.0.
- `quantum-agent/internal/agent/ctunnel_driver.go` - existing driver,
  typed params, kernel bring-up/teardown, health/counters.
- `docs/network-lab-status-data-contract.md` (PR #40) - canonical
  enums, failure taxonomy, freshness, S1-S10.
- `docs/CORE-CONTRACT.md`, `docs/STATUS-DATA-CONTRACT.md` (PR #36) -
  core contract and display-data rules this document extends.
