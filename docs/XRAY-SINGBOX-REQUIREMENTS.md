# xray + sing-box Method Requirements (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged); display rules in `docs/STATUS-DATA-CONTRACT.md`
(PR #36, merged). Where this document and PR #40 differ, PR #40 wins.
Same template as the previous core requirement documents.

Evidence: `quantum-cores/xray/MANIFEST.json` (xray 26.11.9, XTLS/
Xray-core, MPL-2.0, 17 methods) and `quantum-cores/sing-box/MANIFEST.json`
(sing-box 1.14.4, SagerNet/sing-box, GPL-3.0, 16 methods); both
linux-amd64/arm64. Requirements marked "verify" are derived and must
be confirmed in the lab phase; they are not measured facts. Neither
core is in managed scope yet. License note: sing-box is GPL-3.0 and
xray MPL-2.0; distribution obligations are a release decision, not
assumed here (verify with employer).

## 1. Methods

xray (17): vless+tcp+reality (current driver shape), vless+xhttp+
reality, vless+grpc+reality (upstream-deprecated), vless+tcp+tls,
vless+ws+tls (deprecated, common in Iran), vless+httpupgrade
(deprecated), vless+mkcp, vless+xhttp+tls, vmess+ws+tls,
vmess+tcp+reality, trojan+tcp+tls, shadowsocks, socks/http-in,
wireguard-inout, hysteria-inout, masque-inout, tun-in.

sing-box (16): vless, vmess, trojan, shadowsocks, hysteria2, hysteria
(v1 legacy), tuic, anytls, shadowtls, ssh, snell, socks-http,
wireguard, openvpn, tun, tailscale.

Deprecated transports (grpc/ws/httpupgrade in xray, hysteria v1) are
catalog-visible only with an explicit deprecation note; new enablement
needs a recorded reason (verify policy).

## 2. Runtime requirements

- **Privilege:** proxy inbounds/outbounds are userspace, no root
  expected (verify). tun-in/tun need CAP_NET_ADMIN and /dev/net/tun
  (gvisor stack may avoid it, verify); wireguard endpoints similar.
- **Ports:** one inbound port per tunnel end plus local proxy ports
  for socks/http-in; panel allocates high ports (verify).
- **Secrets:** UUIDs, REALITY private keys/shortIds, TLS certs/keys,
  trojan/shadowsocks passwords, WireGuard keys, SSH credentials,
  tailscale auth keys are secret material: never displayed, never in
  `failure_detail`, redacted in logs. REALITY public key/SNI are
  config, still not display data beyond method name (verify).
- **Config surface:** both cores take large JSON configs; panel must
  generate from typed params with schema validation, never free-text
  config upload in managed scope (verify driver generation).
- **Scope discipline:** socks/http local proxies, tailscale mesh and
  openvpn outbound are not panel tunnel methods by default;
  `can_enable:false` until a scope decision.

## 3. Health semantics per end

- `up` requires inbound/outbound pair connected **and** data-plane
  observation through the tunnel, not process existence alone.
- REALITY/TLS handshake failure: `auth_failed` or `config_invalid`
  (verify distinguishability); peer absent: `peer_unreachable`;
  deprecated transport blocked by path: `peer_unreachable`/`timeout`,
  never `link_down` without evidence.
- Reconnect after `down` is `recovering` until data-plane check
  passes; recovery time recorded (PR #40 S3).

## 4. Metrics, logs, errors

- Per tunnel: wire/payload bytes, connections, RTT, loss (UDP/QUIC
  carriers), reconnect count, uptime; unmeasured `null` with reason,
  never `0`. Metrics only in `up`/`degraded`/`failover`.
- Logs per instance, secret-redacted (UUIDs, keys, passwords) before
  leaving the agent; access logs with client addresses never reach
  the browser (IP label rule).
- Errors map to the PR #40 `failure_cause` taxonomy.

## 5. QA checklist (no server needed)

1. Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) with
   `core:"xray"` method_id 1-17 and `core:"sing-box"` method_id 1-16.
2. Leak audit: no UUIDs/keys/passwords/certs, no IP addresses
   (datacenter/country labels only) in any payload (PR #40 S10).
3. Capability gate and deprecation notes as above.
4. Stale/`unknown` rendering past `stale_after_s`.

Lab scenarios follow PR #40 S1-S10 per method group, gated by the
readiness checklist. No server test was run here.

## 6. Open questions

- REALITY key/shortId provisioning and rotation.
- Deprecated transport policy and migration path.
- sing-box GPL-3.0 distribution obligations for agent bundles.
- tun stack choice (gvisor vs system) and privilege contract.

## Appendix: evidence index

- `quantum-cores/xray/MANIFEST.json`, `quantum-cores/sing-box/MANIFEST.json`
- `docs/network-lab-status-data-contract.md` (PR #40)
- Previous core requirement documents (PR #56/#76/#80/#85/#91)
- `docs/QA-GOLDEN-PAYLOADS.md` (PR #68)
