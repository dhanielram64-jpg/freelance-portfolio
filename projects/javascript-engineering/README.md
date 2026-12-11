# JavaScript Engineering — Modular Async Service Practice

## Problem
Show maintainable JavaScript structure: configuration, validation, async data access,
error propagation, and safe public projections instead of a single script.

## Objective
Build a small task service with separated modules, deterministic tests, and a demo
entrypoint. Secrets must never appear in configuration output.

## Technical approach
- `config.mjs`: validated defaults; expose `apiKeyPresent` boolean only, never the value.
- `store.mjs`: in-memory async repository with fault injection (`failNext()`).
- `service.mjs`: request validation and public DTO projection (`toPublic` strips fields).
- Errors at boundaries: validation returns Results; store failures reject and are
  asserted in integration tests.

## Tools and technologies
Node 24 ES modules, `node:test`, async/await, ESLint and Prettier (JavaScript project only).

## Implementation
Files in this folder: `config.mjs`, `store.mjs`, `service.mjs`, `index.mjs`,
`unit.test.mjs`, `integration.test.mjs`.

## Verification
See [test-results.md](test-results.md).

## Actual results
- Unit + integration rerun: 10/10 tests pass.
- Demo run: creates a task, lists tasks, and handles a simulated store failure.
- ESLint: clean after declaring Node globals in the flat config.
- Prettier check over the JavaScript project sources: clean.

## Known limitations
- In-memory store; no database, HTTP server, persistence, or auth.
- Lint/format claims apply to this project only, not every file in the workspace.
- No coverage measurement or CI.
