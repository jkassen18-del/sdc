# SDC product vision

SDC is a system-to-system orchestration platform built around a universal graph execution engine. The platform composes capabilities into nodes, nodes into reusable collectives, and collectives into automations that coordinate systems and services.

## Product hierarchy

Workspace → Canvas → Graph → Node → Port → Edge

Node → Collective → Collective of collectives → Automation

A node is a capability, not a vendor. A collective is a versioned graph with a public interface. An automation is an executable composition. A connector package exposes capabilities through manifests and isolated runtime adapters.

## Product pillars

- Universal capability nodes, independent of vendor identity.
- Typed data, event and control-flow connections.
- Reusable nested collectives with public boundary ports.
- One automation model for simple and advanced workflows.
- Hybrid central orchestration and remote execution workers.
- Manifest-driven connectors across SaaS, infrastructure, databases, devices, protocols, agents and CLIs.
- Execution transparency, data provenance, logs, traces, replay and recovery.
- Governance through identity, scoped permissions, approvals, secret references and audit.
- A spatial canvas that behaves as a programming environment, not a decorative dashboard.

## Design principle

The canvas is the authoring environment; the graph contract is the product model; the runtime is responsible for execution. A visual edge must never imply successful execution unless the runtime has actually processed it.
