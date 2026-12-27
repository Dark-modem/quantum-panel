# gost Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the previous core requirement documents.

Evidence: `quantum-cores/gost/MANIFEST.json` (gost 3.3.3, go-gost/gost,
MIT, linux-amd64/arm64, 37 methods). Requirements marked "verify" are
derived from those fields and must be confirmed in the lab phase; they
are not measured facts. gost is not in managed scope yet.

## 1. Method groups (37 methods)

| Group | IDs | Methods | Transport |
|---|---|---|---|
| relay carriers | 1-22 | relay+tcp/tls/mtls/ws/mws/dtls/quic/http3/h3/wt/grpc/http2/h2/kcp/icmp/ftcp/ssh/sshd/obfs-http/obfs-tls/pht/utls | tcp, udp, icmp |
| reverse forward | 23-24 | rtcp, rudp | tcp, udp |
| proxy services | 25-28 | ss, socks5, socks4, http-proxy | tcp |
| forwarding | 29-30 | forward-local, forward-remote | tcp |
| device | 31-32 | tun (L3), tap (L2) | any |
| transparent | 33-34 | redirect-tcp, redirect-udp | tcp, udp |
| dispatch/other | 35-37 | sni, dns, masque | tcp+tls, udp |

Current driver shape per manifest: relay+ws (id 4). All methods are
userspace and IPv4+IPv6; all need a port except relay+icmp.

## 2. Runtime requirements

- **Privilege:** relay/proxy/forward methods are userspace, no root
  expected (verify). Exceptions to verify per method: relay+icmp raw
  ICMP may need CAP_NET_RAW or ping-socket sysctl; tun/tap need
  CAP_NET_ADMIN and /dev/net/tun (gvisor tungo variant may avoid it);
  redirect-tcp/udp need iptables REDIRECT rules, i.e. privilege and
  host firewall mutation with guaranteed cleanup.
- **Ports:** one carrier port plus forwarded/service ports; panel
  allocates high ports and handles collisions (verify).
- **Secrets:** relay auth, ss password, socks/http credentials, TLS/
  mTLS certs and keys, SSH credentials are secret material: never
  displayed, never in `failure_detail`, redacted in logs. mTLS needs
  cert material on both ends with rotation story (verify).
- **Scope discipline:** proxy services (ss/socks/http), dns and sni
  are not tunnel methods in the panel sense; enabling them needs an
  explicit scope decision, default `can_enable:false` (verify).
- **Carrier diversity:** 22 relay carriers is a benchmark matrix, not
  22 enablements; benchmark recommends, employer approval applies.

## 3. Health semantics per end

- `up` requires carrier connected **and** data-plane observation
  through the forwarded/service port, not process existence alone.
- Carrier up, service refusing: `degraded`/`down` with `timeout` or
  `process_died` (verify distinguishability). Peer absent:
  `peer_unreachable`. Auth/cert mismatch: `auth_failed`. Bad carrier
  or mux config: `config_invalid`. Missing privilege/device/iptables:
  `config_invalid` until a typed permission cause exists, with
  scrubbed `failure_detail` naming the capability.
- Reconnect after `down` is `recovering` until data-plane check
  passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, connections/sessions, RTT, loss
  (UDP carriers), reconnect count, uptime; unmeasured `null` with
  reason, never `0`. Metrics only in `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted before leaving the agent.
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"gost"` for method_id 1-37; every enum value renders.
2. Leak audit: no credentials/keys/TLS material, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate: catalog-visible, `can_enable:false` with
   `block_reason` until gost's roadmap turn; proxy/dns/sni scope
   decision recorded before any enablement.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per carrier group, gated by the
readiness checklist. No server test was run here.

## 6. Open questions

- Which relay carriers enter the benchmark shortlist first.
- tun/tap and redirect privilege/cleanup contract on agent hosts.
- mTLS cert provisioning and rotation.
- Proxy-service scope decision (ss/socks/http/dns/sni).

## Appendix: evidence index

- `quantum-cores/gost/MANIFEST.json` - 37 methods, 3.3.3, MIT.
- `docs/network-lab-status-data-contract.md` (PR #40)
- Previous core requirement documents (PR #56/#76/#80/#85)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
