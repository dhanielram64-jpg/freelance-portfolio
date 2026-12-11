# QA Engineering — Unit, API, and Regression Practice

## Problem
Demonstrate entry-level QA capability with executable evidence: validation logic,
money calculations, paging behaviour, a small HTTP API, and a regression-safe fix.

## Objective
Build pure functions and a local stub API, write boundary-first tests, reproduce a
real (planted) regression, patch it minimally, and show reproducible results.

## Technical approach
- Pure functions with Result-style errors (`{ ok, value }` / `{ ok:false, error }`).
- Node.js built-in test runner (`node --test`) after evaluating Vitest; the built-in
  runner satisfied the requirements with zero dependencies.
- Fail-first regression: capture failing output, patch one line, re-run green. No
  assertion was weakened or skipped.

## Tools and technologies
Node 24.23.0, ES modules, `node:test`, `node:assert`, built-in HTTP server/fetch.

## Implementation
- `src.mjs`: `validateEmail`, `calcPrice`, `clampPage`.
- `server.mjs`: local stub API (`/health`, `/items` GET and POST validation).
- `cart.mjs`: regression exercise — discount applied twice (planted bug + minimal fix).
- `unit.test.mjs`, `api.test.mjs`, `cart.test.mjs`: assertions in this folder.

## Verification
See [test-results.md](test-results.md).

## Actual results
- Unit/paging/regression file: `unit.test.mjs` + `cart.test.mjs` rerun gave 29/29 in
  the source workspace before copies were made.
- API file: `api.test.mjs` rerun gave 18/18.
- Total QA evidence: 47/47 automated assertions passing on the rerun date.
- The cart regression failed before the patch (`8910 !== 9900`) and passed after.

## Known limitations
- Stateless stub API; no auth, persistence, or third-party endpoints.
- No coverage measurement or CI.
- Money/email rules are practice rules, not any employer's specification.
- The oversized-body guard in the stub was implemented but not covered by an
  automated case in this suite.
