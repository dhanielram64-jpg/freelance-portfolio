# TypeScript Development — Strict-Mode Practice

## Problem
Demonstrate typed JavaScript-to-TypeScript capability: domain modelling, discriminated
unions, generics, optional properties, async error handling, and exhaustive switches.

## Objective
Compile a small typed service under strict settings and run the compiled output.

## Technical approach
- Interfaces and union types model tasks and priorities (`low | normal | high`).
- Discriminated `Result<T>` union for async success/failure without thrown TypeErrors.
- Generic helpers (`toggle<T>`, `byPriority<T>`) preserve caller element types.
- Exhaustive switch with `assertNever` catches unhandled priority values at compile time.

## Tools and technologies
TypeScript 5.9.3, NodeNext ES modules, strict compiler options
(`strict`, `noUnusedLocals`, `noUnusedParameters`, `exactOptionalPropertyTypes`).

## Implementation
Files in this folder: `model.ts`, `service.ts`, `main.ts`, `tsconfig.json`.

## Verification
See [build-results.md](build-results.md).

## Actual results
- `tsc -p tsconfig.json` completed with exit 0.
- Compiled `dist/main.js` ran and printed the task count, toggled state, high-priority
  count, async title result, and priority descriptions.
- An intentionally incorrect typed assignment was checked as a probe during the source
  build and was rejected by the compiler before being removed.

## Known limitations
- TypeScript 7.x was not used: its native Android binary is unavailable on this host,
  so the project pins 5.9.3.
- Small practice service; no framework, database, HTTP layer, or production deployment.
- No unit tests are included for the TypeScript folder; verification is compile + run.
