# SDC — SuperDuperConnector

SDC is a modular, spatial system-composition environment. Users arrange and connect services, APIs, operations, data views and whole canvases on a navigable 2D workspace.

## Product principles
- One graph engine for both simple and advanced builds.
- Multiple canvases inside a workspace; canvases can link through explicit graph portals and declared boundary ports.
- Extensible nodes with arbitrary typed properties, inputs, outputs, actions and data views.
- Connectors expose capabilities through versioned manifests rather than bespoke UI code.
- Charts, tables, logs and metrics are first-class graph objects with source provenance.
- Blender-inspired workspace discipline: flat 2D plane, compact typography, editor regions, inspector, minimap, precise grid and keyboard-first controls.
- Complexity must remain navigable through hierarchy, semantic zoom, modules, search and filtering.

## Foundation
React + TypeScript + Vite, XYFlow graph editor, Zustand state, Zod contracts. This is a frontend foundation and illustrative graph prototype, not a production execution engine.

## Run
Requirements: Node.js 20.11+ and npm 10+.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Core vocabulary
Workspace → Canvas → Graph → Node → Port → Edge.

A graph portal opens another canvas and exposes selected boundary ports. Connecting to a portal means connecting to its declared interface, not creating hidden cross-canvas edges.

## Documentation
- [Product vision](docs/PRODUCT_VISION.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Graph model](docs/GRAPH_MODEL.md)
- [Connector manifest](docs/CONNECTOR_MANIFEST.md)
- [UX principles](docs/UX_PRINCIPLES.md)
- [Roadmap](docs/ROADMAP.md)

## Important
Do not scale complexity by shrinking hundreds of nodes onto one surface. Use nested graphs, reusable modules, semantic zoom, minimaps, filters and focused inspection.
