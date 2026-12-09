# Roadmap

## Stage 0 — Spatial foundation (delivered)

React/TypeScript canvas shell, pan/zoom/select/connect, starter node types, inspector, workspace map and nested canvas navigation.

## Stage 1 — Universal graph contracts (delivered foundation)

- Capability manifests independent of vendor integrations.
- Typed input/output port contracts and conservative payload compatibility.
- Collective manifests with versioned graph references and public interfaces.
- Graph validation for duplicate identities, dangling references, port direction and type compatibility.
- Hybrid execution placement contract (central, worker or automatic).

## Stage 2 — Collective engine (current implementation)

- Expose selected node ports as public collective inputs and outputs.
- Publish a canvas as a versioned graph snapshot.
- Preserve internal graph topology and map public ports to internal node ports.
- Validate public port identity and internal boundary bindings.
- Store reusable collective definitions in the workspace registry.
- Insert a published collective into another canvas as one opaque node.

Remaining: edit and publish new versions, compatibility migration, nested collective execution and runtime boundary data propagation.

## Stage 3 — Automation semantics

Triggers, sequential and parallel execution, conditional branches, loops, state scopes, retries, deadlines, cancellation, approval pauses, idempotency and failure propagation.

## Stage 4 — Execution runtime

Define the node lifecycle, run state machine, scheduler, deterministic dispatch, adapter contract, execution context, event delivery and durable run traces. Begin with a small end-to-end automation using real connectors.

## Stage 5 — Hybrid workers

Central orchestration, worker registration and heartbeat, outbound worker channel, scoped execution grants, capability adapters, dispatch, revocation and structured node results.

## Stage 6 — Connector packages

Build the connector catalogue as capability packages using the universal manifest and runtime protocol. Prioritise a small set of end-to-end integrations before expanding coverage.

## Stage 7 — Control plane and operations

Secret vault, identity and role permissions, audit logs, immutable run history, replay, environments, import/export, templates, rollback and deployment hardening.

## Stage 8 — Ecosystem

Collective and automation templates, package registry, sharing, custom capability development, collaboration and ecosystem extensions.

Deferred until foundations stabilise: marketplace scale, real-time collaboration, arbitrary user code execution, WASM sandbox and large-scale event bus.
