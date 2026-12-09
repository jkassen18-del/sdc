# SDC — SuperDuperConnector

**A system-to-system orchestration platform built around a composable graph execution engine.**

SDC is designed to make systems, services, applications, databases, infrastructure, devices, processes, agents and workflows communicate through a shared graph model. It is not an integration directory with a visual canvas attached. The graph is the product model: capabilities become nodes, nodes compose into collectives, and collectives communicate with other collectives to perform larger operations.

> Any capability can become a node. Any graph can become a reusable collective. Any collective can participate in a larger automation.

## The core idea

`Node → Collective → Collective of collectives → Automation`

- **Node:** one capability, operation, trigger, query, transformation, decision, agent task or controlled command.
- **Connection:** a typed contract defining how data, events or control signals move between node ports.
- **Collective:** a reusable, versioned graph with a public input/output interface and encapsulated internal topology.
- **Automation:** a complete orchestration graph that composes nodes and collectives into a coordinated operation.
- **Runtime:** the execution system that evaluates the graph, dispatches work, manages state and records what happened.

A Salesforce operation, an HTTP request, a SQL query and an SSH task are all capabilities. They should use the same node and execution model rather than four unrelated integration implementations.

## What SDC is intended to become

SDC aims to provide one environment where a team can:

1. Connect systems through reusable capability nodes rather than bespoke point-to-point scripts.
2. Combine nodes into collectives that have explicit public interfaces.
3. Connect one collective to another collective, including nested and multi-level compositions.
4. Build simple linear automations or advanced event-driven orchestration using the same graph model.
5. Route events and structured data across APIs, databases, agents, infrastructure, devices and internal services.
6. Run work centrally or dispatch it to remote workers near private networks and systems.
7. Inspect every execution, understand the data path, identify failures and safely retry or recover work.
8. Package, version, share, import and reuse capabilities, collectives and automation templates.
9. Govern execution through identities, permissions, approvals, secret references and audit history.
10. Extend the platform through connector packages, protocols, MCP servers, CLIs and custom capability providers.

## Six architectural layers

| Layer | Responsibility |
|---|---|
| **1. Node engine** | Capability manifests, node instances, configuration, typed ports, triggers, actions, queries, agents and transformations. |
| **2. Connection engine** | Typed connections, payload contracts, schema compatibility, routing, mapping and explicit transformations. |
| **3. Collective engine** | Reusable nested graphs, public boundary ports, encapsulation, versioning and interface compatibility. |
| **4. Automation engine** | Triggers, schedules, sequencing, parallel work, conditions, loops, state, retries, timeouts, approvals and cancellation. |
| **5. System runtime** | API, MCP, CLI, database, webhook, protocol, device and remote-worker adapters. |
| **6. Control plane** | Identity, access policies, credentials, secrets, audit, versions, worker registry, deployment and execution history. |

## Nodes: capabilities, not products

Nodes represent operations that can be composed. A connector package can expose many nodes and capabilities.

### Node categories

- **Triggers:** webhooks, polling, schedules, database events, message subscriptions and monitoring alerts.
- **Actions:** create, update, delete, send, deploy, acknowledge, execute and provision operations.
- **Data:** database queries, API reads, files, metrics, logs, tables and structured datasets.
- **Logic:** conditions, routers, filters, comparisons, switches and validation.
- **Transforms:** field mapping, normalization, parsing, serialization, aggregation, formatting and enrichment.
- **Agents:** delegated tasks, tool-using agents, agent teams, planning, classification and summarization.
- **Human interaction:** approvals, review gates, assignments, forms and manual decisions.
- **Infrastructure:** controlled SSH/CLI tasks, containers, deployment operations and infrastructure provisioning.
- **Control flow:** delays, loops, iterators, parallel branches, joins, retries, error routes and subgraph calls.

### Example node capabilities

| Node | Example operations |
|---|---|
| HTTP | REST requests, authentication, pagination, response mapping |
| Database | Query, insert, update, transaction, stored procedure |
| GitHub | Repositories, issues, pull requests, workflows |
| Slack / Teams | Messages, notifications, channels, approvals |
| Monitoring | Subscribe to alerts, query metrics, inspect events |
| SSH | Execute approved remote commands through an assigned worker |
| Terraform | Plan, inspect, approve and apply controlled infrastructure changes |
| Agent | Investigate, classify, reason over permitted context and call approved tools |
| Transform | Map fields, convert formats, filter and enrich payloads |
| Condition | Evaluate an expression and route execution |
| Collective | Invoke a versioned graph through its public interface |

## Collectives: reusable systems inside the system

A collective is a first-class graph object, not merely a visual group.

Every collective is intended to have:

- A private internal graph of nodes and connections.
- Explicit public input and output ports.
- Port-to-internal-node boundary bindings.
- Configurable parameters and execution policies.
- Defined failure, retry and timeout behaviour.
- A stable identity and immutable versions.
- Interface compatibility checks.
- Its own execution history and diagnostics.
- The ability to be inserted into another graph as one node.

### Composition examples

`Monitoring collective → Decision collective → Remediation collective`

`Authentication collective → CRM collective → Notification collective`

`Data ingestion collective → Processing collective → Analytics collective`

A collective can contain other collectives. The graph hierarchy should remain navigable without exposing every internal node on the parent canvas.

## Automation and execution model

A connection is not decoration. It declares a relationship between typed ports and determines how an event, payload or control signal can move.

### Required automation capabilities

- Event-driven and webhook-triggered execution.
- Scheduled and interval-based execution.
- Sequential and parallel execution.
- Conditional branching and multi-route decisions.
- Loops, iteration, batching and fan-out/fan-in.
- Data mapping and transformations between nodes.
- Execution context and scoped state.
- Retry policies, backoff, timeouts and deadlines.
- Error routes, failure propagation and compensation.
- Human approval checkpoints and pause/resume.
- Run cancellation and controlled recovery.
- Idempotency and duplicate-event handling.
- Version-pinned execution and reproducible runs.
- Per-node inputs, outputs, logs, timing and status.
- Searchable execution history and debugging traces.

Simple mode and advanced mode must use the same underlying engine. Simple mode should make common automations easier to author, not create a separate limited automation system.

## Hybrid execution architecture

SDC is designed around central orchestration with optional distributed execution workers.

### Central control plane

Owns the workspace, graph definitions, validation, identity, permissions, policy, secret references, versions, scheduling, dispatch and execution records.

### Central workers

Execute workloads that can safely reach their target systems from the central environment, such as public SaaS APIs and centrally reachable services.

### Remote workers

Run inside private networks or near systems requiring local access: private databases, internal APIs, SSH targets, CLI tools, devices and restricted infrastructure.

Workers should authenticate independently, receive short-lived scoped execution grants, and report structured results. They should not receive the entire credential store. Outbound connectivity to the control plane is preferred where practical.

## System and connector ecosystem

The connector catalogue is intended to be a library of capability packages. Each package can expose triggers, actions, queries, data views, authentication requirements, permission scopes and runtime requirements through a versioned manifest.

The planned ecosystem spans:

| Ecosystem | Intended coverage |
|---|---|
| CRM and ERP | Customer records, sales, finance, inventory and business operations |
| Communication | Chat, messaging, email, calls and notifications |
| Productivity | Documents, calendars, tasks, forms and collaboration |
| Files and storage | File systems, cloud storage, document platforms and object storage |
| Databases | SQL, NoSQL, caches, warehouses and database events |
| Analytics and observability | Metrics, logs, traces, dashboards, alerting and reporting |
| DevOps and cloud | Git providers, CI/CD, cloud platforms, containers and infrastructure as code |
| Support and HR | Service desks, ticketing, customer support, employee and workforce systems |
| IoT and devices | Device telemetry, gateways, sensors, industrial and local network systems |
| Protocols and messaging | HTTP, REST, GraphQL, WebSockets, MQTT, AMQP, queues and event streams |
| Public data and maps | Public datasets, geospatial services, mapping and location data |
| Media | Image, video, audio, media processing and content services |
| AI and machine learning | Model providers, inference endpoints, embeddings, vector search and evaluation |
| Automation platforms | External workflow engines and automation systems, including n8n |
| Terminals and remote execution | SSH, shell, PowerShell, remote commands and managed execution environments |
| Agents and MCP | MCP servers, tools, agent runtimes, agent collectives and tool discovery |
| CLIs and containers | Command-line tools, Docker, container runtimes and build systems |
| Visual programming | Graph-based tools, scripting environments and external node ecosystems |
| Scripting and data formats | JavaScript, TypeScript, Python, JSON, YAML, XML, CSV and structured transformations |

This table describes the intended coverage, not a claim that every provider or capability is already implemented. Connector availability, authentication and operation support will be tracked individually.

## Canvas and workspace experience

The canvas is a programming environment for composing systems, not a decorative dashboard.

### Simple mode
- Start with a trigger and add actions.
- Connect compatible nodes.
- Configure properties and mappings.
- Use straightforward conditions and approvals.
- Save and reuse common flows.

### Advanced mode
- Nested collectives and subgraphs.
- Complex branching and parallel execution.
- Loops, joins, state and error handling.
- Custom transformations and expressions.
- Execution inspection and debugging.
- Hybrid worker placement and runtime policies.

### Spatial workspace
- Multiple canvases within a workspace.
- Nested graph navigation and explicit boundary ports.
- Workspace topology and dependency map.
- Pan, zoom, minimap and focused inspection.
- Search, filtering, grouping and semantic zoom.
- Keyboard-first editing, alignment and graph organisation.
- Consistent compact typography and practical editor panels.

The interface should stay information-dense and functional. Avoid decorative dashboards, oversized hero sections, unnecessary cards, generic coloured icons and redundant controls. Execution state, node relationships, data and useful operational information take priority.

## Data, observability and debugging

Data is a first-class part of the graph. SDC is intended to support:

- Structured event and payload inspection.
- Schema-aware field mapping.
- Tables, charts, metrics, logs and query results.
- Provenance showing which node produced a value.
- Input/output inspection at every execution step.
- Execution timelines and dependency traces.
- Error details, retry attempts and worker diagnostics.
- Filtering by automation, node, version, status and time.
- Replay and controlled re-execution where safe.

Sensitive values must be redacted. Large payloads should be bounded or stored by reference rather than copied indiscriminately into logs.

## Governance and operational controls

The platform is intended for real operational environments, so execution must be governed.

- Users, teams, roles and permission scopes.
- Workspace and environment boundaries.
- Connector authentication and secret vault references.
- Least-privilege capability grants.
- Approval gates for sensitive operations.
- Audit history for configuration and execution changes.
- Immutable published graph and collective versions.
- Worker identity, registration, health and revocation.
- Environment-specific configuration and deployment.
- Import/export, templates, rollback and controlled releases.
- Policy checks before execution and before publishing.

Credentials must never be stored directly in graph documents, exposed in ordinary node properties, or written to execution logs. Arbitrary host command execution is not a default capability; remote execution must be explicitly configured, scoped and authorised.

## Current implementation status

This section separates existing repository foundations from the intended product so the README does not overstate what is working.

### Implemented foundations

- React, TypeScript and Vite application.
- XYFlow graph canvas with pan, zoom, selection and connections.
- Workspace with multiple canvas documents.
- Nested canvas navigation through graph portals.
- Node inspector and editable node properties.
- Starter node, portal and illustrative data-view types.
- Zustand local persistence.
- Typed port definitions and initial graph endpoint validation.
- Capability manifest schema.
- Collective manifest and public interface contracts.
- Central, worker and automatic execution placement types.
- Collective snapshot creation and public-port bindings.
- Publishing a canvas as a reusable collective.
- Inserting a published collective as an opaque node in another canvas.

### Implemented execution foundation

- In-process graph executor with dependency ordering and connection validation.
- Port-to-port payload propagation and inactive-branch skipping.
- Conditional routing, field mapping, bounded iterator output and bounded delay.
- Recursive execution of pinned nested collective snapshots.
- Collective public input/output mapping across graph boundaries.
- Per-node status, input/output, duration, attempt and structured log records.
- Dry-run execution control in the editor.
- Adapter registration by node ID or node category; live mode fails closed without an adapter.

### Not yet production capabilities

- Production connector adapters and credential management.
- Durable automation scheduler, queues and persistent run history.
- Distributed worker registration, dispatch and private-network execution.
- Concurrent branch scheduling, retries, replay, durable cancellation and recovery.
- Per-item iterator child runs and join semantics.
- Server-side persistence and multi-user collaboration.
- Production approval, policy, audit and observability services.
- Full connector catalogue and marketplace.

A sample node or data view is not a live integration. A manifest is not an operational connector. A graph connection is not proof that a workflow has executed.

## Development roadmap

| Stage | Milestone | Outcome |
|---|---|---|
| 0 | Spatial foundation | Workspace, canvas, node editing and navigation |
| 1 | Universal graph contracts | Capability manifests, typed ports and graph validation |
| 2 | Collective engine | Reusable graph snapshots, public ports, bindings, registry and collective nodes |
| 3 | Automation semantics | Initial triggers, branching, transforms, bounded iteration and delay foundations implemented; parallelism, durable state and failure policies remain |
| 4 | Execution runtime | In-process dry-run and adapter contract implemented; durable scheduler, run persistence and worker dispatch remain |
| 5 | Hybrid workers | Remote worker identity, dispatch, scoped grants and private-network execution |
| 6 | Connector packages | Manifest-driven adapters and prioritised real integrations |
| 7 | Control plane | Users, roles, secrets, policies, audit and environments |
| 8 | Operational readiness | Replay, monitoring, deployment, rollback and reliability |
| 9 | Ecosystem | Templates, sharing, package registry and community extensions |

### Immediate development priorities

1. Complete collective authoring, interface validation and version management.
2. Make graph documents serialisable, publishable and independent of editor state.
3. Define the runtime execution contract and deterministic node lifecycle.
4. Implement a small end-to-end automation using real adapters.
5. Add the central scheduler and remote-worker protocol.
6. Expand connector coverage only after the runtime contract is stable.

## Technology direction

| Area | Direction |
|---|---|
| Frontend | React + TypeScript + Vite |
| Graph editor | XYFlow / React Flow |
| Client state | Zustand |
| Contracts and validation | Zod + JSON Schema |
| Backend | TypeScript + Fastify |
| Persistence | PostgreSQL |
| Execution orchestration | Durable workflow engine; evaluate Temporal once execution semantics stabilise |
| Remote execution | Authenticated SDC workers with scoped grants |
| Connector protocol | Versioned capability manifests and isolated adapters |
| Integration extensibility | HTTP, MCP, CLI, database, webhook and protocol adapters |

Technology choices remain subject to implementation and operational testing; the architecture and contracts take priority over premature infrastructure complexity.

## Repository structure

```text
src/
  app/          Application shell and graph editor
  data/         Demo and starter graph data
  graph/        Graph types, contracts and collective logic
  store/        Workspace and editor state
  runtime/      Graph execution and nested collective runtime
docs/
  ARCHITECTURE.md
  COLLECTIVE_ENGINE.md
  EXECUTION_RUNTIME.md
  CONNECTOR_MANIFEST.md
  GRAPH_MODEL.md
  ORCHESTRATION_MODEL.md
  PRODUCT_VISION.md
  ROADMAP.md
  SPATIAL_ENGINE.md
  UX_PRINCIPLES.md
```

## Development

Requirements: Node.js 20.11+ and npm 10+.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Product principle

**SDC connects capabilities, not just applications. It composes systems, not just integrations.**

The long-term objective is a universal orchestration environment in which an individual node, a collective of nodes, or a network of collectives can communicate through explicit contracts and participate in governed, observable automation.


## Executable graph runtime

SDC now includes an in-process graph execution engine for local dry-run and adapter-backed execution. It validates connection endpoints, orders nodes by dependency, propagates values through connected ports, routes conditional branches, supports bounded transforms/iterators/delays, and recursively executes pinned collective graph snapshots through their public interfaces.

### Execution modes

- **Dry-run (default):** built-in graph logic executes, while unconfigured action/integration/agent nodes are pass-through only and explicitly warn that no live side effect occurred.
- **Live adapter mode:** node-specific or category-level executor functions can perform a real operation. An action without a registered executor fails closed; SDC does not pretend that an integration ran.

### Collective runtime

Collective nodes resolve the exact version stored in their reference, map public inputs into the internal graph, execute nested nodes, and return mapped public outputs to the parent graph. Missing versions, invalid ports, graph cycles and excessive nesting fail execution. Nested node records are included in the run result.

### Runtime boundaries

This is an execution-engine foundation, not yet a production orchestration service. It currently runs in-process and sequentially. Durable queues, parallel branch scheduling, retries/backoff, replay, persistent run history, credential brokering, remote workers, scheduler services and production approval gates remain roadmap work. See [docs/EXECUTION_RUNTIME.md](docs/EXECUTION_RUNTIME.md).
