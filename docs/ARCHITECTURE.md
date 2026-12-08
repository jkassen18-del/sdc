# Architecture

Initial stack: React + TypeScript + Vite; @xyflow/react; Zustand; Zod. Backend target: TypeScript + Fastify. Persistence target: PostgreSQL. Durable execution candidate: Temporal after graph semantics stabilize.

Subsystems: workspace/canvas service; framework-independent graph model; versioned capability registry; isolated connector runtime; schema-driven data-view renderer; immutable execution and run history.

Boundary rules: UI state is not the canonical graph document. Manifests are untrusted and schema-validated. Secrets never appear in node JSON or logs. Portals store target canvas and declared interface snapshots. Edges connect ports. Runs pin immutable graph versions.