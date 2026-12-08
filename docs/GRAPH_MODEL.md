# Graph model

Entities: Workspace (ownership/security boundary); Canvas (versioned graph document); Node (placed definition instance); Port (typed endpoint with direction/schema/cardinality); Edge (connection between compatible ports); Graph portal (nested canvas reference with boundary ports); Module (reusable versioned graph with stable interface).

Port kinds: event, data, command, control, graph. Kinds are semantic categories; compatibility also validates payload schemas. Incompatible ports require an explicit adapter.

Hierarchical zoom: workspace overview shows canvas regions and dependencies; canvas view shows nodes and groups; module view opens nested graphs; node inspection reveals properties, ports, data views and run history. Use semantic zoom instead of shrinking all details.

Integrity: unique IDs, no dangling edges, valid endpoint direction, compatible schemas, valid portal interfaces, explicit cycle policy, validate before publishing.