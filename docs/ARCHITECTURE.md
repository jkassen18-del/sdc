# Architecture

Initial stack: React + TypeScript + Vite; @xyflow/react; Zustand; Zod. Backend target: TypeScript + Fastify. Persistence target: PostgreSQL. Durable execution candidate: Temporal after graph semantics stabilize.

## Six platform layers

1. **Node engine:** capability manifests, node instances, typed ports and node-level configuration.
2. **Connection engine:** endpoint validation, payload contracts, event routing and explicit transforms.
3. **Collective engine:** versioned nested graphs with public interfaces and private internal topology.
4. **Automation engine:** triggers, branching, parallelism, iteration, state, retries, deadlines, approvals and cancellation.
5. **System runtime:** isolated API, MCP, CLI, database, webhook, protocol and device adapters.
6. **Control plane:** identity, permissions, secret references, audit, immutable versions, dispatch, worker registry and execution history.

## Hybrid deployment

The control plane is central. It owns graph authoring, validation, policy, secret references, versioning and orchestration state. Central workers execute workloads with direct network access. Optional remote workers execute near private systems and return structured results to the control plane. Placement is declared by capability requirements and resolved by the scheduler.

## Boundary rules

- UI state is not the canonical graph document.
- Manifests and external payloads are untrusted and schema-validated.
- Secrets never appear in node JSON, worker logs or execution traces.
- Collectives expose explicit public ports; internal graph topology stays encapsulated.
- Runs pin immutable graph and capability versions.
- Workers receive short-lived, scoped grants rather than broad control-plane credentials.
- The canvas is an editor for the graph model, not the execution engine itself.

The current application remains a local-first editor prototype. Runtime dispatch, durable execution, remote worker management, multi-user persistence and secret storage are not yet implemented.