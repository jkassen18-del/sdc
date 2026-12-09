# SDC — SuperDuperConnector

SDC is a system-to-system orchestration platform. Nodes represent capabilities, not products; nodes compose into reusable collectives, and collectives compose into larger automations.

## Product model

`Node → Collective → Collective of collectives → Automation`

- **Nodes** expose typed inputs and outputs for capabilities such as API operations, database queries, transformations, triggers, agents and approved remote commands.
- **Collectives** are versioned graphs with explicit public interfaces. Their internal nodes and edges remain encapsulated when reused.
- **Automations** compose nodes and collectives using one graph model, from simple linear flows to advanced orchestration.

The canvas is the authoring environment. It is not the runtime.

## Architecture

The platform is divided into a node engine, connection engine, collective engine, automation engine, system runtime and control plane. Deployment follows a **hybrid execution architecture**: central orchestration with optional remote workers for private networks and systems that require local reachability.

## Foundation

React + TypeScript + Vite, XYFlow graph editor, Zustand state and Zod contracts. The current application is a frontend graph editor and contract foundation; it is not yet a production workflow runtime.

## Run

Requirements: Node.js 20.11+ and npm 10+.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Documentation

- [Product vision](docs/PRODUCT_VISION.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Orchestration model](docs/ORCHESTRATION_MODEL.md)
- [Graph model](docs/GRAPH_MODEL.md)
- [Connector manifest](docs/CONNECTOR_MANIFEST.md)
- [Roadmap](docs/ROADMAP.md)
- [UX principles](docs/UX_PRINCIPLES.md)