# Case Studies — Bug Fixing

| Case | Bug reproduced | Root cause | Minimal fix | Regression evidence |
|---|---|---|---|---|
| 1 Logic | `average([2,4,6])` returned 3 instead of 4 | Divisor was `n + 1` | Divide by `n` | Fixed variants return 4; empty array returns 0 |
| 2 Async | Greeting contained `[object Promise]` | Promise result concatenated without `await` | Await before string use | Fixed async greeting returns the resolved name |
| 3 Validation | Quantity `-2` produced a negative total | No numeric/range validation | Validate finite unit and integer quantity >= 1 | Negative and NaN inputs return structured errors |
| 4 Transform | Total was 750 instead of 7.5 and input order changed | In-place `sort()` and cents reported as dollars | Copy before sorting; convert cents to dollars | Input preserved; total is 7.5; IDs sorted in copy |
| 5 API handling | Malformed success payload threw `TypeError` | Code assumed `data.id` always existed | Check transport, status, and payload shape; return `Result` | `HTTP_500`, `BAD_SHAPE`, and `NETWORK` cases pass without throwing |

## Commands

```bash
cd dev-lab/bug-lab
node --test
```

## Rerun result

| Tests | Pass | Fail | Exit |
|---:|---:|---:|---:|
| 11 | 11 | 0 | 0 |
