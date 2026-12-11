# Bug Fixing — Five Reproduced Practice Bugs

## Problem
Show a disciplined bug-fixing workflow: reproduce, identify root cause, apply the
smallest patch, and protect the fix with regression tests.

## Objective
Each bug includes buggy and fixed variants in the same module, captured before/after
behaviour, and an executable regression suite for the fixed behaviour.

## Technical approach
- Buggy and fixed implementations are exported side-by-side for auditable comparison.
- Tests assert fixed behaviour and structured errors rather than exception text where
  possible.
- Fixes are kept minimal and local to the faulty logic.

## Tools and technologies
Node 24 ES modules, `node:test`, promises/async-await.

## Implementation
- `bug1-logic.mjs`: average divides by `n + 1` instead of `n`.
- `bug2-async.mjs`: missing `await` stringifies `[object Promise]`.
- `bug3-validation.mjs`: unchecked quantity permits negative totals.
- `bug4-transform.mjs`: in-place sorting mutates caller data; cents were reported as dollars.
- `bug5-api.mjs`: assumes success shape and throws a raw `TypeError` on malformed data.

## Verification
See [case-studies.md](case-studies.md).

## Actual results
- Buggy behaviour was reproduced before patching for all five cases.
- Fixed-behaviour regression suite: 11/11 tests pass on rerun.
- API failures now return structured results (`HTTP_500`, `BAD_SHAPE`, `NETWORK`) instead
  of leaking exceptions.

## Known limitations
- Deliberately planted practice bugs, not production defects.
- Fixes are intentionally small; production hardening (logging, retries, observability)
  is out of scope.
- These examples do not imply experience with any employer's codebase or incident process.
