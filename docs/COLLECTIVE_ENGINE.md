# Collective engine

A collective is an immutable, versioned graph snapshot with a public interface. It is the reusable composition unit between individual capability nodes and complete automations.

## Authoring lifecycle

1. Build a graph on a canvas.
2. Mark selected node input/output ports as **Exposed**.
3. Publish the canvas with a collective name.
4. SDC snapshots the graph and records each public port's internal node/port binding.
5. Insert the published collective into another canvas as one opaque node.

The parent graph sees only the collective's public ports and version reference. Internal nodes and edges remain part of the stored snapshot.

## Boundary rules

- Public input ports map to an internal node input port.
- Public output ports map from an internal node output port.
- Public port IDs are derived from their internal node/port identity.
- Duplicate public IDs and invalid bindings prevent publication.
- A published definition records the source canvas ID and source version, but stores its own graph snapshot.
- Inserting a collective references a specific immutable version; editing the source canvas does not silently change the published definition.

## Runtime execution

The graph runtime resolves the collective node's pinned ID and version. Parent values are mapped to the matching internal node input ports. The stored internal graph then executes recursively using the same graph engine. Once it completes, bound internal output values are returned under the collective's public output port IDs. Nested node execution records are included in the parent run result.

Nested depth is bounded. Missing definitions or mismatched pinned versions fail closed. The runtime does not silently replace a missing version with the latest version.

## Current implementation

- Exposed-port selection and snapshot publication.
- Workspace-local collective registry and opaque collective nodes.
- Public input/output boundary bindings.
- Recursive nested graph execution and parent/child value propagation.
- Pinned-version lookup and nested-depth protection.
- Nested node records and execution logs.

## Not implemented yet

Collective version creation/upgrades, interface migration, server-side registry persistence, durable collective run history, distributed execution and concurrent branch scheduling remain future work.
