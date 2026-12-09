# SDC orchestration model

SDC is a system-to-system orchestration platform. The canvas is the authoring surface; the graph document and its contracts are the platform model. A visible line is an executable data-flow declaration only after its endpoints pass validation.

## Composition hierarchy

`Node → Collective → Collective of collectives → Automation`

- **Node:** one capability instance backed by an API, MCP server, CLI, database, webhook, protocol adapter, agent or internal operation.
- **Collective:** a versioned graph with private internal nodes and edges, plus an explicit public input/output interface. It can be placed as one node in another graph.
- **Automation:** a graph composed from nodes and collectives, with triggers and execution policy.

A product integration is a package of capability manifests, not a special graph object. A monitoring product can publish query, event-subscription and acknowledgement capabilities.

## Capability manifest

A capability manifest is versioned and describes identity, category, runtime adapter, input/output ports, configuration schema, supported capabilities and execution placement. Node instances reference a manifest version and hold configuration separately. Credentials are references to control-plane secret records; they must never be embedded in node configuration or execution payloads.

## Port and connection contracts

Ports have stable IDs, direction, semantic kind and an optional payload schema. Connections must originate from an output, terminate at an input, reference existing nodes and ports, use compatible semantic kinds, and satisfy the declared payload schema contract.

The generic `data` kind is an explicit adapter boundary, not permission to silently coerce arbitrary values. Incompatible payloads require a transform node or explicit adapter.

## Hybrid execution placement

The control plane owns authoring, graph validation, identity, policy, secrets, versioning, dispatch and execution history. Central workers handle reachable SaaS APIs and orchestration coordination. Remote workers run inside private networks or near systems that require local reachability, such as SSH, CLI, private databases and devices.

A graph declares placement requirements; the scheduler selects an eligible worker. Workers receive scoped, short-lived execution grants and report structured node results. They do not receive the entire credential vault. Worker connectivity is outbound to the control plane where practical.

## Runtime semantics (target)

The runtime must define trigger delivery, sequential and parallel branches, conditions, iteration, state scope, deadlines, retries, cancellation, approval pauses and failure propagation. Every run pins an immutable graph and capability-manifest version. Each node attempt records timestamps, status, bounded input/output references and redacted diagnostics.

## Trust boundaries

- Manifests and incoming events are untrusted input and must be validated.
- Secrets are referenced, never serialized into graph documents or logs.
- Node execution is capability-scoped; arbitrary host execution is not a default node behavior.
- Remote workers authenticate independently and receive only the grants needed for a run.
- Publishing validates the complete graph and all collective interface boundaries.

## Current implementation boundary

This milestone adds reusable manifest/interface contracts and graph endpoint validation. It does not claim to execute workflows, schedule workers, store secrets, or provide durable run history yet. Those remain separate runtime and control-plane milestones.