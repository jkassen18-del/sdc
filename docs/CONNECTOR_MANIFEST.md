# Connector capability manifest

A versioned manifest declares connector capabilities so SDC can generate configuration forms, ports, permission prompts and data views.

```json
{"manifestVersion":"1.0","connector":{"id":"example.metrics","name":"Example Metrics","version":"0.1.0","runtime":"http"},"authentication":{"type":"api_key","scopes":["metrics.read"]},"properties":[{"id":"endpoint","label":"API endpoint","type":"url","required":true}],"triggers":[{"id":"alert_received","label":"Alert received","output":{"kind":"event","schema":{"type":"object"}}}],"actions":[{"id":"query_metrics","label":"Query metrics","inputs":[{"id":"query","kind":"data","schema":{"type":"object"}}],"outputs":[{"id":"series","kind":"data","schema":{"type":"array"}}]}],"dataViews":[{"id":"cpu_timeseries","label":"CPU usage","renderer":"timeseries","source":"query_metrics.series"}],"permissions":["metrics.read"]}
```

Requirements: versioned schema; explicit auth scopes; JSON Schema for properties and payloads; allowlisted renderer IDs; runtime validation; secret references only (never raw credentials); connector code cannot inject frontend code.