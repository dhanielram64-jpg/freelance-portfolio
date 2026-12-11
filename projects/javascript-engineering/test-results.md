# Test Results — JavaScript Engineering

## Commands

```bash
cd dev-lab/javascript
node --test
node src/index.mjs
npx eslint src test
npx prettier --check "src/**/*.mjs" "test/**/*.mjs" eslint.config.mjs
```

## Rerun summary
| Suite | Tests | Pass | Fail | Exit |
|---|---:|---:|---:|---:|
| Unit | 7 | 7 | 0 | 0 |
| Integration (async store roundtrip/failure) | 3 | 3 | 0 | 0 |
| **Total** | **10** | **10** | **0** | **0** |
| ESLint | — | clean | — | 0 |
| Prettier check | — | clean | — | 0 |

## Lint note
The first ESLint run reported `no-undef` for Node globals such as `setTimeout` and
`fetch`. The correction declared the Node global set in the ESLint config rather than
disabling the rule.
