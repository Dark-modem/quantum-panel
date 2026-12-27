# Agents, Topologies, and Tunnels — Current API Map and Proposed Contract

Status: phase-0 proposal, updated in phase 1 (UI tunnels list + corrections)
Owner: Backend Go #1
Base reviewed: `Dark-modem/quantum-panel` branch `dev`
Scope: agents, topologies, and tunnels in `quantum-panel`, plus the panel/agent
contract where it affects those domains. Cores, benchmark, and dashboard APIs
are out of scope except where an endpoint above crosses into them.

## 1. Executive summary

The panel currently exposes the same three domains through **three overlapping
HTTP surfaces**, backed by **two different data models**:

1. **Legacy / operator surface** — `/api/agents`, `/api/topologies`,
   `/api/agent-tunnels`, plus agent enrollment and the agent WebSocket.
   Registered in `internal/panel/main.go`. Several mutations are gated by
   `requireLegacy` and answer `403 E-LEGACY-01` unless legacy operations are
   explicitly enabled (`internal/panel/legacygate.go`).
2. **Mesh surface** — `/api/mesh/...`, registered in
   `internal/panel/meshapi.go` (`registerMeshRoutes`), backed by the SQLite
   store models in `internal/store/models.go` / `models2.go`.
3. **UI surface** — `/api/ui/...`, registered in `internal/panel/uiapi.go`
   (`registerUIAPIRoutes`), read-mostly view models assembled in
   `uiapi_agents.go` and `uiapi_topo.go` from the mesh store.

Consequences visible today:

- Two `Topology` types exist with different identity schemes:
  `store.Topology` (`id int64`, `enabled`, JSON-blob `health_check` /
  `failover`) and `panel.Topology` (`id string`, `role`, `local_ip`,
  `remote_ip`, `country`, `tunnel_ids`, `disabled`), the latter persisted as
  file JSON (`topologies.json`).
- Two tunnel records exist: `store.Tunnel` (`id int64`, `tunnel_key`,
  `topology_id`, `local_server_id`, `remote_server_id`, `engine`,
  opaque-JSON `engine_params`, `enabled`) and `panel.agentTunnel`
  (`id string` `at_…`, hub/node agent IDs, lifecycle `state`, pairing token
  that must never leave the API, ack/teardown fields), persisted as
  `agent_tunnels.json` (0600).
- Two agent records exist: `store.Agent` (mesh view, linked to a server) and
  `panel.agentRecord` (registry/enrollment view, `agt_…` ID, key hash,
  desired/ack/last-state). They overlap in name, role, country, version,
  hostname, public IP and status, with no single documented source of truth.
- Response shapes are mostly ad-hoc `map[string]any` view models, so the
  contract is whatever each handler happens to emit; there is no versioned
  schema, pagination convention, or single error envelope across surfaces
  (`writeAPIError` on legacy/mesh, `uiErrWrite` with `E-…` codes on UI).

This document maps what exists, lists gaps, and proposes one contract to
converge on. It does not change behaviour.

## 2. Cross-cutting behaviour (current)

- **Auth:** operator endpoints use `requireAuth`; mutations additionally use
  `requireCSRF`. Agent-facing endpoints are separate: enrollment
  (`POST /api/agent/enroll`, rate-limited, enroll-token header), artifact
  download (`GET /api/agent/artifact/{name}`, rate-limited), and the agent
  WebSocket (`GET /api/agent/ws`, agent ID/key headers). Header names and
  envelope types come from `github.com/Dark-modem/quantum-protocol` via the
  aliases in `internal/panel/agentproto.go`.
- **Legacy gate:** legacy host-operator mutations (including
  `POST/DELETE /api/agent-tunnels…` power/restart/delete) are disabled by
  default and return `403 E-LEGACY-01`. Reads are not gated.
- **IDs:** mesh/store entities use `int64` IDs; agents use string IDs
  (`agt_…`); legacy topologies and agent-tunnels use string IDs; UI tunnel
  detail is addressed by tunnel **key** (`/api/ui/tunnels/{key}`), while mesh
  tunnels are addressed by numeric ID. The same tunnel can therefore have
  three identifiers (numeric ID, `tunnel_key`, legacy `at_…` ID).
- **Timestamps:** Unix seconds (`created_at`, `last_seen`) in store models.
- **Secrets:** `store.Agent.KeyHash` is `json:"-"`; `agentTunnel.Token` is
  persisted but documented as never leaving the API. Any contract must keep
  both out of every response.

## 3. Agents

### 3.1 Current endpoints

Operator / legacy (`internal/panel/main.go`, handlers in `agentreg.go`,
`agent_ops_ctrl.go`, `agent_update_ctrl.go`):

| Method | Path | Notes |
|---|---|---|
| POST | `/api/agent/enroll` | Agent-facing; body `name, hostname, os, arch, version, caps[]`; enroll-token header |
| GET | `/api/agent/artifact/{name}` | Agent-facing artifact download |
| GET | `/api/agent/ws` | Agent WebSocket (hello/heartbeat/desired/ack/command envelope) |
| GET | `/api/agents` | List (registry view) |
| GET | `/api/agents/{id}` | Detail |
| POST | `/api/agents/tokens` | Mint enroll token; body `role, country, label, expires_days, datacenter` |
| GET | `/api/agents/tokens` | List tokens (prefix only) |
| POST | `/api/agents/tokens/{id}/revoke` | Revoke token |
| POST | `/api/agents/{id}/revoke` | Revoke agent |
| POST | `/api/agents/{id}/command` | Body `op, params{}`; allowlisted ops only |
| POST | `/api/agents/{id}/desired` | Push desired state (matrix instance/action/hub/bundle) |
| POST | `/api/agents/{id}/update` | Agent update |
| POST | `/api/agents/{id}/op` | Body `op, payload, confirm` |
| GET | `/api/agents/updates` | Update availability |
| POST | `/api/agents/update-outdated` | Update all outdated agents |

Mesh (`meshapi.go`, `meshapi2.go`):

| Method | Path | Notes |
|---|---|---|
| GET | `/api/mesh/agents` | Store view incl. v2 session state (`proto_version`, `engine_catalog`, `has_pending_desired`, `has_applied_v2`, `last_error`, `runtime[]`) |
| POST | `/api/mesh/agents/{id}/link` | Body `server_id` — attach agent to a configured server |
| POST | `/api/mesh/agents/{id}/public-ip` | Set public-IP override |
| POST | `/api/mesh/agents/{id}/engine-catalog` | Body `catalog` (raw JSON reported by agent) |
| POST | `/api/mesh/agents/{id}/push` | Compile + deliver DesiredV2 |
| POST | `/api/mesh/agents/{id}/profile/hardening` · `/netopt` · `/confirm` · `/rollback` | Safe-apply profiles |
| GET | `/api/mesh/profiles/pending` | Profiles awaiting confirmation |

UI (`uiapi.go`, `uiapi_agents.go`):

| Method | Path | Notes |
|---|---|---|
| GET | `/api/ui/agents` | `{agents: [...]}` view rows |
| GET | `/api/ui/agents/{id}` | `{agent: {...}, tunnels, recent events}` view |
| GET | `/api/ui/agents/{id}/topologies` | Topologies the agent belongs to |
| GET | `/api/ui/agents/{id}/engines` | `{agent_id, arch, engines[]}` incl. not-installed engines |
| POST | `/api/ui/agents/{id}/engines/{engine}/enable` · `/disable` | Engine lifecycle (crosses into cores scope) |
| POST | `/api/ui/agents/{id}/public-ip` | Body `public_ip` (nullable; explicit empty clears) |
| POST | `/api/ui/agents/{id}/rename` | Body `name` |
| DELETE | `/api/ui/agents/{id}` | Decommission/delete |

### 3.2 Current data model

`store.Agent`: `id, server_id, name, role, country?, status, version,
hostname, public_ip, last_seen, applied_revision`, resource snapshot
(`arch, os, cpu_cores, cpu_pct, load1, mem_total_mb, mem_used_mb,
disk_total_gb, disk_used_gb, uptime_s, virt, cpu_model`) and
`public_ip_override`. Effective public IP = override when non-empty.

`panel.agentRecord` additionally carries enrollment/registry state: caps,
key hash (never serialised to operators), desired state, last ack, last
heartbeat state, traffic rates, revoked flag, enrollment datacenter and
observed IPv4/IPv6.

### 3.3 Gaps

- No single agent resource: list/detail exist in three shapes; fields such
  as status vocabulary (`online|offline|revoked` in the registry) vs the UI
  status mapping are not documented as one enum.
- Rename exists only on the UI surface; link-to-server only on mesh;
  revoke/command/desired only on legacy. A client must know all three.
- `POST /api/agents/{id}/command` (`op, params`) and
  `POST /api/agents/{id}/op` (`op, payload, confirm`) overlap without a
  documented distinction or deprecation path.
- No pagination/filtering contract for agent lists; no `ETag`/revision
  precondition on mutations, although agents already track
  `applied_revision`.

## 4. Topologies

### 4.1 Current endpoints

| Method | Path | Surface / notes |
|---|---|---|
| GET · POST | `/api/topologies` | Legacy list/create (`panel.Topology`, enriched payload) |
| PATCH · DELETE | `/api/topologies/{id}` | Legacy update/delete (string ID) |
| POST | `/api/topologies/{id}/active` | Legacy power on/off |
| GET | `/api/mesh/topologies` | Mesh list (`{topologies: [...]}`, incl. `tunnel_count`) |
| POST | `/api/mesh/topologies/generate` | Generate topology/tunnels |
| POST | `/api/mesh/topologies/dc` | Create from two datacenters (Iran + foreign) |
| GET · PATCH · DELETE | `/api/mesh/topologies/{id}` | Mesh detail/update/delete (numeric ID); PATCH body `enabled, health_check, failover` (raw JSON) |
| GET · POST | `/api/mesh/topologies/{id}/weights` | List/set tunnel weights |
| GET | `/api/ui/topologies` | UI list (uifold alias to the mesh list handler) |
| GET | `/api/ui/topologies/{id}` | UI detail: `{topology:{id,name,enabled}, members, totals}` |
| POST | `/api/ui/topologies/{name}/members/add` · `/members/remove` | Membership add/remove (uifold; addressed by topology **name**, body `agent_id`, `topology_id?`) |
| GET | `/api/ui/topologies/{id}/ports` | Per-member port ledger/reservations/observed |
| POST | `/api/ui/topologies/{id}/tunnels/{key}/weight` | Body `weight` (0–1000) |


### 4.2 Current data model

`store.Topology`: `id, name, enabled, created_at, health_check?, failover?`
(the last two are JSON blobs copied into the balancing policy).
Membership is indirect: servers belong to datacenters, tunnels reference
local/remote servers, and agents link to servers; the UI derives members
from that graph. `panel.Topology` instead stores role/IPs/country and a
`tunnel_ids[]` list directly.

### 4.3 Gaps

- Creation has three different semantics (legacy record, mesh generate,
  mesh DC-pair create) with no documented equivalence or migration.
- Membership add/remove exists only on the UI surface and is addressed by
  topology name (`{name}`), while every other topology endpoint uses the
  numeric ID; rename therefore changes the membership URL.
- `health_check` / `failover` are opaque blobs at the API boundary; their
  schema lives in the protocol module and is not referenced from the HTTP
  contract.
- The UI topologies list is a mesh-handler alias, so its row shape
  (store fields + `tunnel_count`) differs from the UI detail shape.

## 5. Tunnels

### 5.1 Current endpoints

| Method | Path | Surface / notes |
|---|---|---|
| GET · POST | `/api/agent-tunnels` | Legacy list/create; create is legacy-gated |
| POST | `/api/agent-tunnels/{id}/power` · `/restart` | Legacy-gated mutations |
| DELETE | `/api/agent-tunnels/{id}` | Legacy-gated; tombstone until both agents ack teardown |
| POST | `/api/mesh/tunnels` | Create; body `topology_id, local_server_id, remote_server_id, tunnel_key, engine, engine_params, enabled` |
| PATCH · DELETE | `/api/mesh/tunnels/{id}` | Patch body: any of `engine, engine_params, enabled, topology_id, local_server_id, remote_server_id, tunnel_key` |
| GET | `/api/ui/tunnels` | UI list across topologies (phase 1): shared tunnel rows + topology ref; empty state is `[]`, never null |
| GET | `/api/ui/tunnels/{key}` | UI detail by tunnel key: tunnel, topology ref, now/ratios/history |
| POST | `/api/ui/topologies/{id}/tunnels/{key}/weight` | Set weight (0–1000) |
| GET | `/api/tunnel-health`, POST `/api/tunnel-health/run` | Health view/run (run is legacy-gated) |

### 5.2 Current data model

`store.Tunnel` is the desired-state record (see §1). `panel.agentTunnel`
is the provisioning/lifecycle record: states `provisioning → registering →
active`, plus `stopped`, `error`, and `deleting` (tombstone), with hub/node
revisions and ack errors. Runtime health/traffic comes from agent
heartbeats, not from either record.

### 5.3 Gaps

- A tunnel's desired state, lifecycle state, and observed health live in
  three places with no unified status enum or documented precedence when
  they disagree (e.g. `enabled=true` but lifecycle `error`).
- `engine_params` is opaque JSON validated by the named engine; the HTTP
  contract does not reference per-engine schemas (relevant now that only
  `ctunnel` is in scope for new managed work — see
  `store.NewManagedCore`).
- Backup/standby role and weight semantics are split between mesh weights,
  UI weight, and topology generation; the contract does not state which is
  authoritative.
- Delete semantics differ: mesh delete is a store delete, legacy delete is
  an ack-tracked tombstone. Clients cannot tell when teardown is complete
  from the mesh surface.

## 6. Proposed contract (to converge on, not yet implemented)

1. **One canonical operator surface:** keep `/api/mesh/...` for
   desired-state CRUD and `/api/ui/...` for read view-models; freeze the
   legacy surface (no new endpoints), document it as deprecated, and remove
   legacy-gated mutations once the mesh/UI equivalents exist. Agent-facing
   endpoints (`enroll`, `artifact`, `ws`) stay separate and versioned by the
   protocol module.
2. **One identity per entity:** agents `agt_…` string ID everywhere;
   topologies and tunnels numeric store ID as primary, `tunnel_key` as a
   unique human alias accepted anywhere an ID is; legacy `at_…` IDs only in
   a `legacy_id` field during migration.
3. **Membership as a resource:** move member add/remove from the
   name-addressed UI routes to
   `POST /api/mesh/topologies/{id}/members {agent_id}` and
   `DELETE /api/mesh/topologies/{id}/members/{agent_id}`, returning the
   updated member list.
4. **Typed schemas:** replace ad-hoc maps for these three domains with
   named request/response structs; publish the JSON field list per endpoint
   (this document is the starting point) and treat field removal/rename as
   breaking. Reference protocol-module schemas for `health_check`,
   `failover`, and per-engine `engine_params` instead of opaque blobs.
5. **Unified status enums:** agent `online|offline|revoked`; tunnel
   lifecycle `provisioning|registering|active|stopped|error|deleting`
   surfaced on mesh/UI tunnel reads alongside `enabled`, with documented
   precedence (observed > lifecycle > desired) for display.
6. **Errors:** one envelope on all operator surfaces:
   `{error: {code, message, field?, detail?}}` with stable `E-…` codes;
   keep HTTP status semantics (400 validation, 401/403 auth/CSRF/legacy,
   404 not found, 409 conflict/relationship, 503 store unavailable).
7. **Mutation safety:** `Idempotency-Key` accepted on create/power/weight
   POSTs; `If-Match` on PATCH using a per-resource `revision` (agents
   already track `applied_revision`; add the equivalent to topologies and
   tunnels).
8. **Lists:** `?limit=&cursor=` pagination and `?status=` / `?topology_id=`
   filters on agent/topology/tunnel lists, with `{items, next_cursor}`
   envelopes — introduced additively so current clients keep working.
9. **Secrets:** key hashes, enroll-token hashes, and tunnel pairing tokens
   never appear in any response; enroll tokens are shown once at mint time
   (prefix thereafter), as today.

## 7. Verification

Phase 0 was documentation-only. Phase 1 adds `GET /api/ui/tunnels`
(`uiapi_lists.go`) with empty-state and seeded tests
(`uiapi_lists_test.go`) and corrects two phase-0 map errors found on
re-reading `uifold.go`: the UI topologies list alias and the
name-addressed membership routes already existed. Test results are
reported in the phase-1 PR description; any test not run is reported
as not run, per team rule 6.

Phase 1 error contract (UI surface, agents/topologies/tunnels): list
reads return `200 + []` when empty (never `null`, never fabricated
rows); a genuine miss on detail/dependency/member reads is
`404 E-NOTFOUND`; membership name/relationship conflicts are `409`;
any other store failure is `E-STORE` with the UI error envelope and a
non-200 status, so error is never mistaken for empty or not-found.
The `/api/mesh` twins keep their mesh-shaped errors unchanged.
