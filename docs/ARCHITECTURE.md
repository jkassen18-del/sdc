# Architecture

Frontend: React + TypeScript + Vite, @xyflow/react and Zustand. Graph contracts use TypeScript and Zod. The current executor is an in-process TypeScript module. Backend direction: TypeScript + Fastify, PostgreSQL persistence and a durable workflow service after execution semantics stabilise.

## Six platform layers

1. **Node engine:** capability manifests, node instances, typed ports and node-level configuration.
2. **Connection engine:** endpoint validation, payload contracts, event routing and explicit transforms.
3. **Collective engine:** versioned nested graphs with public interfaces and private internal topology.
4. **Automation engine:** trigger delivery, topological execution, branching, iteration, state, retries, deadlines, approvals and cancellation.
5. **System runtime:** isolated API, MCP, CLI, database, webhook, protocol and device adapters.
6. **Control plane:** identity, permissions, secret references, audit, immutable versions, dispatch, worker registry and execution history.

## Implemented runtime foundation

The repository now includes an in-process graph executor. It validates port connections, computes dependency order, propagates values, routes condition branches, supports bounded transform/iterator/delay primitives, and recursively invokes pinned collective snapshots through public boundary ports. It returns node-level records, outputs and structured logs.

Execution defaults to dry-run. Unconfigured action, integration and agent nodes do not perform side effects; live mode requires a registered executor and fails closed when one is missing.

## Hybrid deployment target

The control plane is intended to own graph authoring, validation, policy, secret references, versioning and orchestration state. Central workers will execute workloads with direct network access. Optional remote workers will execute near private systems and return structured results. Placement will be declared by capability requirements and resolved by a scheduler.

## Boundary rules

- UI state is not the canonical graph document.
- Manifests and external payloads are untrusted and schema-validated.
- Secrets never appear in node JSON, worker logs or execution traces.
- Collectives expose explicit public ports; internal graph topology stays encapsulated.
- Runs pin immutable graph and capability versions.
- Workers receive short-lived, scoped grants rather than broad control-plane credentials.
- The canvas is an editor for the graph model, not the execution engine itself.

## Current limits

Execution is currently sequential, in-process and local to the application. Durable queues, retries, persistent run history, a credential broker, remote worker management, multi-user persistence, scheduler dispatch, production audit and approval services are not implemented. See [EXECUTION_RUNTIME.md](EXECUTION_RUNTIME.md) and [ROADMAP.md](ROADMAP.md).
