# Spatial graph engine — milestone 1

## Delivered
- Workspace map listing all canvases and their node/edge counts.
- Independent canvas documents with stable IDs, parent references and version counters.
- Create canvas and navigate into nested graph portals; breadcrumbs return to the workspace map.
- Portal creation creates a child canvas and records its parent/portal relationship.
- React Flow node and edge changes are applied to the active canvas only.
- Typed port checks reject missing handles, reversed directions and incompatible semantic kinds.
- Inspector edits node property values.
- Zustand persistence stores the workspace document in browser local storage.
- Canvas topology view lists parent-to-child canvas dependencies.

## Deliberate limits
This is a local-first editor milestone. It does not yet provide multi-user persistence, server sync, graph execution, connector authentication, arbitrary schema adapters, undo/redo, or a complete port/property authoring UI. The sample chart is explicitly illustrative, not live telemetry.

## Data integrity rules
A canvas owns its nodes and edges. A portal references a child canvas ID. Cross-canvas navigation is represented by the portal and canvas parent metadata; edges remain local to one canvas. Graph execution must validate boundary interfaces before runtime support is added.