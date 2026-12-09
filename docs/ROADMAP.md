# Roadmap

## Stage 0 — Spatial foundation (delivered)

React/TypeScript canvas shell, pan/zoom/select/connect, starter node types, inspector, workspace map and nested canvas navigation.

## Stage 1 — Universal graph contracts (current)

- Capability manifests independent of vendor integrations.
- Typed input/output port contracts and conservative payload compatibility.
- Collective manifests with versioned graph references and public interfaces.
- Graph validation for duplicate identities, dangling references, port direction and type compatibility.
- Hybrid execution placement contract (central, worker or automatic).

## Stage 2 — Collective authoring

Boundary-port authoring, encapsulated nested graphs, reusable collective registry, immutable versions and interface compatibility checks.

## Stage 3 — Automation semantics

Triggers, sequential and parallel execution, conditional branches, loops, state scopes, retries, deadlines, cancellation, approval pauses and failure propagation.

## Stage 4 — Hybrid runtime

Central orchestrator, worker registration and heartbeat, outbound worker channel, scoped execution grants, capability adapters, dispatch and structured node results.

## Stage 5 — Control plane and operations

Secret vault, identity and role permissions, audit logs, immutable run history, replay, environments, import/export, templates, rollback and deployment hardening.

## Stage 6 — Connector packages

Build the connector catalogue as capability packages using the universal manifest and runtime protocol. Prioritize a small set of end-to-end integrations before expanding coverage.

Deferred: marketplace, real-time collaboration, arbitrary user code execution, WASM sandbox and large-scale event bus until the graph and execution contracts stabilize.