# Product vision

SDC is a spatial system-composition environment. Users arrange and connect apps, services, APIs, devices, data, logic and whole canvases on a navigable 2D workspace.

## Pillars
- Spatial composition: pan, zoom, selection, snapping, alignment, grouping, layers, minimap and focus mode.
- Graph hierarchy: canvases contain graph portals; portals expose declared boundary ports; modules are reusable versioned graphs.
- Open-ended nodes: arbitrary typed properties, ports, actions and data views.
- Connector capabilities: manifests describe triggers, actions, auth, permissions, properties, ports and views.
- Data as a first-class object: charts, tables, logs, metrics and query results.
- Execution transparency: graph version, node inputs/outputs, timing, status and errors.
- Progressive complexity: simple and advanced modes use the same graph model.

Workspace → Canvas → Graph → Node → Port → Edge. A portal is a real graph boundary, not a screenshot or hidden direct reference. Monitoring canvas example: Zabbix/Prometheus trigger → severity condition → metrics view → incident ticket action → portal to Incident Response → reporting output.