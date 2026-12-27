# Core Requirements Index - All 14 Cores (Phase 1)

Status: proposal (phase 1, documentation only; no server test run)
Owner: Network & Tunnel Cores, with Network/Lab Testing
Canonical status reference: `docs/network-lab-status-data-contract.md`
(PR #40, merged). Where this index and PR #40 differ, PR #40 wins.
This index links each core's requirement document, states roadmap
order, the capability gate, and the aggregated "verify" list for the
lab phase. Requirement documents marked with a PR number are the
evidence; merge state is whatever `dev` shows when read.

## 1. Roadmap order and documents

| # | Core(s) | Methods | Document | PR |
|---|---|---|---|---|
| 1 | ctunnel | 49 | `docs/CTUNNEL-METHOD-REQUIREMENTS.md` | #56 |
| 2 | frp | 16 | `docs/FRP-METHOD-REQUIREMENTS.md` | #76 |
| 3 | backhaul + rathole | 8 + 6 | `docs/BACKHAUL-RATHOLE-REQUIREMENTS.md` | #80 |
| 4 | chisel + wstunnel | 1 + 2 | `docs/CHISEL-WSTUNNEL-REQUIREMENTS.md` | #85 |
| 5 | gost | 37 | `docs/GOST-METHOD-REQUIREMENTS.md` | #91 |
| 6 | xray + sing-box | 17 + 16 | `docs/XRAY-SINGBOX-REQUIREMENTS.md` | #96 |
| 7 | hysteria + naive | 2 + 1 | `docs/HYSTERIA-NAIVE-REQUIREMENTS.md` | #99 |
| 8 | waterwall | 18 | `docs/WATERWALL-REQUIREMENTS.md` | #103 |
| 9 | easytier | 1 | `docs/EASYTIER-REQUIREMENTS.md` | #105 |
| 10 | udp2raw | 4 | `docs/UDP2RAW-REQUIREMENTS.md` | #108 |

Supporting contracts: `docs/CORE-CONTRACT.md` (PR #26),
`docs/STATUS-DATA-CONTRACT.md` (PR #36),
`docs/QA-GOLDEN-PAYLOADS.md` (PR #68). Total: 14 cores, 178 methods.

## 2. Capability gate (all cores)

- Only ctunnel is in managed scope first; every other core is
  catalog-visible with `can_enable:false` and a `block_reason`
  until its roadmap turn, its requirement document is merged, and
  lab verification for its method group passes.
- Enabling a core additionally needs: typed config schema (no
  free-text config), secret handling per its document, health
  semantics mapped to PR #40 enums, golden-payload QA, leak audit.
- Benchmark only recommends; applying a method needs employer
  approval relayed with `approval_id`. No one-click apply.
- Architecture gate: udp2raw is amd64-only; arm64 agents report
  `method_unsupported` with reason.
- License gate: sing-box GPL-3.0, easytier LGPL-3.0, xray/waterwall
  MPL-2.0, ctunnel/backhaul AGPL-3.0 - distribution obligations are
  a release decision per core before bundling.

## 3. Aggregated verify list for the lab phase

Privilege: ctunnel kernel methods (CAP_NET_ADMIN/module), gost
relay+icmp/tun/tap/redirect, xray/sing-box tun, waterwall fake-tcp,
easytier TUN/faketcp, udp2raw CAP_NET_RAW + iptables RST rules.
Typed permission error does not exist yet; interim mapping is
`config_invalid`.

Health distinguishability: auth failure vs silence (salamander,
REALITY, network-secret, xtcp NAT punch), carrier-up/inner-down
(udp2raw, ws edge_ip), multi-path partial loss (connection-stripe,
easytier relayed vs direct), UDP idle silence (rathole, wstunnel).

Data plane: `up` requires observation through the tunnel for every
core; interface/process existence is never sufficient.

Secrets: per-core inventories are in each document; common rule -
never displayed, never in `failure_detail`, redacted in logs, no IP
addresses to the browser (datacenter/country labels only) until a
masking rule is approved.

MTU/overhead: manifest overhead exists for ctunnel and hysteria;
all other cores need lab measurement before `inner_mtu` is set.

Scope decisions pending: gost proxy/dns/sni services, xray/sing-box
socks/http + tailscale + openvpn, easytier public shared nodes and
config-server, naive server half (sing-box inbound vs forwardproxy
Caddy), waterwall chain recipes vs free composition, deprecated
transports (xray grpc/ws/httpupgrade, hysteria v1).

Supply chain: udp2raw 2023 version/amd64-only; catalog duplicated
in manifest, agent driver, and panel; artifact SHA-256 + ed25519
verification fail-closed before agents receive binaries.

## 4. QA entry point

Golden payloads per `docs/QA-GOLDEN-PAYLOADS.md` (PR #68) for every
canonical enum; per-core method_id ranges are in each document.
Lab scenarios follow PR #40 S1-S10 per method group, gated by the
Senior Manager readiness checklist before costly Iran/foreign
servers are requested. No server test was run for this index.
