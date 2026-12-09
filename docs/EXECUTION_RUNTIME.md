# Execution runtime

This is the first in-process TypeScript graph executor. It supports local dry-run validation and a registration contract for real node adapters. It is not yet a durable orchestration service or distributed worker system.

## Execution semantics

- Validate node references, port direction and semantic port kinds.
- Topologically order dependencies and reject circular connections.
- Propagate values only through connected, active output ports.
- Skip downstream nodes when no incoming route is active.
- Evaluate constrained condition expressions and activate one branch.
- Map fields in transform nodes using dot-separated input paths.
- Bound iterator collection size and delay duration.
- Recursively execute nested collective snapshots.
- Map collective public inputs to internal node ports and internal outputs back to public ports.
- Pin collective references to an exact version and fail closed when unavailable.
- Record node inputs, outputs, status, duration, attempt and structured logs.
- Support cancellation signals for runs and delay nodes.

## Built-in node categories

| Category | Behaviour |
|---|---|
| TRIGGER | Starts a graph and emits the supplied run payload. |
| CONDITION | Evaluates a simple field-path comparison and selects a matching output. |
| TRANSFORM | Maps selected fields from an input object. |
| ITERATOR / LOOP | Validates and emits a bounded item collection. |
| DELAY | Waits for a bounded duration and forwards the input. |
| COLLECTIVE | Executes a pinned nested graph and maps its public outputs. |
| ACTION / INTEGRATION / AGENT | Dry-run pass-through only unless an adapter is registered. |

## Adapter registration

Register an executor by node ID or category (for example `ACTION`). In `live` mode, an action without an executor fails closed. Real adapters must validate configuration and permissions, apply timeouts and idempotency, resolve credentials through a future credential broker, and return bounded, redacted output.

## Current limitations

Execution is sequential and in-process. Durable queues, retries/backoff, persistent run history, a secret vault, worker dispatch, parallel branch scheduling, approval services and production audit storage are not provided. Iterators currently emit a bounded collection; they do not yet create one child run per item. Conditions are constrained and do not evaluate arbitrary JavaScript.
