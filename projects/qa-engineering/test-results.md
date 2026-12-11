# Test Results — QA Engineering

## Commands

```bash
cd qa-lab/unit-testing
node --test

cd qa-lab/api-testing
node --test
```

## Rerun summary (source workspace)
| Suite | Tests | Pass | Fail | Exit |
|---|---:|---:|---:|---:|
| Unit (`unit.test.mjs`, incl. clampPage) | 26 | 26 | 0 | 0 |
| Cart regression (`cart.test.mjs`) | 3 | 3 | 0 | 0 |
| API (`api.test.mjs`) | 18 | 18 | 0 | 0 |
| **Total** | **47** | **47** | **0** | **0** |

## Regression evidence
Before fix: cart subtotal 10000, discount 10%, tax 10% expected 9900 cents, actual 8910 cents.
After fix: all three cart tests pass, including the exact 9900-cent case.

## Notes
- API suite initially left the stub server listening; adding `server.close()` produced a
  clean 18/18 run with zero cancellations.
- Results were rerun in the source workspace; copied portfolio files were not edited.
