# SDC orchestration model

SDC is a system-to-system orchestration platform. The canvas is the authoring surface; the graph document and its contracts are the platform model. A visible connection becomes an executable data-flow declaration only after its endpoints pass validation.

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

## Current execution semantics

The in-process runtime validates connection endpoints, topologically orders nodes, propagates output values through active edges and skips downstream nodes when no incoming route is active. Condition nodes evaluate a constrained field-path comparison and select one output branch. Transform, bounded iterator and delay nodes have built-in behaviour.

Collective nodes resolve a pinned definition, map parent inputs to internal boundary ports, recursively execute the stored graph snapshot, and map internal outputs back to the collective's public output ports. Node records and logs are returned to the caller.

The default mode is dry-run. Action/integration/agent nodes pass through their input with a warning when no adapter is registered. Live mode fails closed if no executor exists for the node ID or category.

## Hybrid execution target

The future control plane will own authoring, graph validation, identity, policy, secrets, versioning, dispatch and durable execution history. Central workers will handle reachable SaaS APIs. Remote workers will run near private systems such as SSH targets, CLIs, private databases and devices. Workers should receive scoped, short-lived grants and connect outbound to the control plane where practical.

## Trust boundaries

- Manifests and incoming events are untrusted input and must be validated.
- Secrets are referenced, never serialized into graph documents or logs.
- Node execution is capability-scoped; arbitrary host execution is not a default node behaviour.
- Remote workers authenticate independently and receive only the grants needed for a run.
- Publishing validates the complete graph and all collective interface boundaries.

## Current implementation boundary

The runtime is a local in-process foundation, not a durable production scheduler. It does not yet provide persistent run history, retries/backoff, durable resume, parallel scheduling, credential storage, remote worker dispatch, approval services or a production audit service.
