# Build Results — TypeScript Development

## Commands

```bash
cd dev-lab/typescript
npm install
npx tsc -p tsconfig.json
node dist/main.js
```

## Verified result
- Compiler: TypeScript 5.9.3 (`tsc --version`).
- Strict compile: exit 0.
- Runtime output from the source project:

```text
[ts-lab] tasks=3 toggledDone=true high=1
[ts-lab] asyncTitle=Release notes
[ts-lab] priorities=urgent,queued,backlog
```

## Platform note
TypeScript 7.x failed on Android because `@typescript/typescript-android-arm64` was
unavailable. TypeScript 5.9.3 is the verified compiler for this portfolio item.
