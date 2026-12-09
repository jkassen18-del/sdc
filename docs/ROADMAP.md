# SDC roadmap

A feature is not complete until executable, validated and documented.

## Completed foundations
- [x] React/TypeScript graph editor, workspace canvases and nested navigation.
- [x] Typed node ports, connection validation and local workspace persistence.
- [x] Collective snapshots, exposed public ports and opaque collective references.
- [x] In-process graph execution contract and topological execution.
- [x] Port-to-port payload propagation and conditional routing.
- [x] Bounded transform, iterator and delay primitives.
- [x] Recursive nested collective execution with public input/output mapping.
- [x] Dry-run mode and fail-closed adapter registration interface.

## Runtime reliability
- [ ] Persistent run records and execution events.
- [ ] Retries, exponential backoff, timeout policies and compensation.
- [ ] Pause, resume, cancellation and idempotency keys.
- [ ] Concurrent independent branches with bounded concurrency.
- [ ] Per-item iterator child runs and join semantics.
- [ ] Payload limits, redaction and structured diagnostics.

## Control plane
- [ ] Authentication, users, teams, roles and environment boundaries.
- [ ] Credential vault and secret-reference resolution.
- [ ] Approval service and policy evaluation.
- [ ] Immutable automation publishing and version promotion.
- [ ] Audit log and administrative controls.

## Hybrid runtime
- [ ] Durable scheduler and dispatch queue.
- [ ] Worker registration, health, heartbeat and revocation.
- [ ] Short-lived scoped execution grants.
- [ ] Remote worker SDK and outbound control-plane connection.
- [ ] Placement constraints and private-network execution.

## Connector ecosystem
- [ ] Versioned capability manifest registry and connector SDK.
- [ ] Prioritised API, database, messaging, monitoring and DevOps adapters.
- [ ] MCP and CLI adapter packages.
- [ ] Connector health checks and permission/scope declaration.

## Product experience
- [ ] Live execution timeline and per-node input/output inspector.
- [ ] Visual branch/loop/parallel authoring.
- [ ] Collective version creation, upgrade and compatibility tooling.
- [ ] Import/export, reusable templates and deployment environments.
