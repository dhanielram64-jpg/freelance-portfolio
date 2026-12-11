# Technical Portfolio — QA & JavaScript Engineering (practice evidence)

All projects in this portfolio are **self-directed practice and demonstration work**
created and verified locally. They are not client projects and do not represent
employment experience. Each project documents what was actually built, how it was
verified, what was measured, and its limitations.

## Contents
- [qa-engineering](projects/qa-engineering/README.md) — unit + API + regression testing with Node built-in runner
- [javascript-engineering](projects/javascript-engineering/README.md) — modular ESM service with async store and safe config
- [typescript-development](projects/typescript-development/README.md) — strict-mode TypeScript service
- [bug-fixing](projects/bug-fixing/README.md) — five reproduced bugs with failing tests, minimal patches, and regression protection

## Verification policy
- No test was marked passing without executing it.
- No production environment was used.
- No client, employer, or account data appears in this portfolio.
- TypeScript 7.x could not run on this Android host, so the TypeScript project uses
  TypeScript 5.9.3.
- ESLint and Prettier checks are scoped to the JavaScript project only.

## How to reproduce
See each project README. The top-level commands are:

```bash
# QA engineering: run all three suites
cd projects/qa-engineering
node --test unit.test.mjs
node --test cart.test.mjs
node --test api.test.mjs

# JavaScript engineering
cd projects/javascript-engineering
node --test test/unit.test.mjs
node --test test/integration.test.mjs
node src/index.mjs

# TypeScript development
cd projects/typescript-development
npm install
./node_modules/.bin/tsc -p tsconfig.json
node dist/main.js

# Bug fixing
cd projects/bug-fixing
node --test bugs.test.mjs
```

## Skills evidenced
[skills-evidence.md](skills-evidence.md)

## Limitations
[limitations.md](limitations.md)
