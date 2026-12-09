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
- Public port IDs are stable within the collective version and derived from their internal node/port identity.
- Duplicate public IDs and invalid bindings prevent publication.
- A published definition records the source canvas ID and source version, but stores its own graph snapshot.
- Inserting a collective references a specific immutable version; editing the source canvas does not silently change the published definition.

## Current implementation

The current frontend supports exposed-port selection, snapshot publication, basic binding validation, a workspace-local collective registry and insertion of collective nodes into parent canvases.

## Not implemented yet

The current collective node is a composition reference, not an executable subgraph. Runtime input/output propagation, nested execution, version upgrades, interface migration, server-side registry persistence and collective-level run traces are future runtime milestones.
