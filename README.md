# atto-session-types.atto

Compile-time checks for send and receive protocols and legal state transitions.

## Proof of concept

Compile valid protocol examples and verify invalid orderings produce diagnostics.

## Status

This repository currently documents the proposed scope.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

**First executable demonstration:** Implement request/reply and reject illegal transitions.

### Architecture
- protocol model
- endpoint state
- compile-negative fixtures
- runtime channel

Keep state in explicit owners; use typed operations and bounded queues, with deterministic fixtures before real I/O.

### Milestones
1. Define state, operations, errors and a reference oracle; create an Atto package and runnable entry point if absent.
2. Implement the listed components and compare the demo with the oracle.
3. Add applicable actor isolation, cancellation, resource limits, and negative cases for invalid input, overload and duplicates.
4. Add applicable persistence and transport; test interruption, recovery, and deterministic replay.
5. Check the invariant below via property tests and bounded model checking/SMT where practical; document assumptions and counterexamples.
6. Qualify real guest execution and benchmark the fixed workload (throughput, p50/p95/p99 latency, peak memory, allocations).

### Acceptance criteria
- Linear endpoint use and protocol validity.
- Explicitly distinguish planned, implemented, and executed behavior; do not claim production readiness.
- Qualify applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS targets separately; AOT and zero-guest-GC where supported. Record pinned source/compiler SHA, command, runner and outcome; zero-step CI is NOT_EXECUTED and host-only tests do not certify guests.
- Keep negative tests, formal assumptions and reproducible workload fixtures. Report compiler/runtime/library gaps to canonical repositories.

Suggested layout: `src/` domain and adapters; `tests/` reference fixtures; `formal/` models; `bench/` workloads; `docs/` evidence. See [Atto specification](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Components and ownership
Protocol AST, duality checker, endpoint state, typed transport adapter. Expose typed requests/results and keep mutation inside explicit state owners.

### Algorithm and implementation order
Represent finite protocol states with send/receive/choice/close; derive dual automaton; validate transitions before consuming a linear endpoint. Start with request/reply before bounded branching.

### Reproducible acceptance scenario
Compile positive request/reply and reject wrong message type, skipped receive, duplicate close and nondual peer; execute accepted protocol under reorder/drop simulation.

### Formal verification obligations
Check duality, linear endpoint use and progress assuming reliable delivery; separate static checker from runtime semantics. Document scope, assumptions, model bounds and counterexamples; a model is not compiled-guest evidence.

### Performance experiment
Compile-check time and message overhead. Pin workload, toolchain, source and environment; record actual latency distributions, allocations and peak memory.

### Delivery gates
1. Pure deterministic Atto reference fixture and negative tests.
2. Real guest integration; bounded resources and relevant concurrency tests.
3. Property tests and formal checks, then applicable backend parity and measured AOT/zero-guest-GC qualification. Mark unsupported and NOT_EXECUTED explicitly; never substitute host-only evidence.
<!-- /atto-poc-implementation-v2 -->

## Executable foundation (qualification pending)

Runtime finite request/reply protocol admission with explicit client/server endpoints and ordered request, response, close. Reject wrong role, message and duplicate close. Not static linear session typing or transport.

Pinned Java guest and independent SMT qualification. Not native AOT evidence.
