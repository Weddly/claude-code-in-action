---
name: verify
description: Verify pending changes before they are called done. Runs the backend and frontend test suites, reads the diff, checks that no test was weakened to make things pass, and reports PASS or FAIL with the evidence. Use when the user asks to verify, check, or confirm that work is complete.
---

Verify the current working-tree changes. Do not edit any code during verification; only report.

## 1. Run the test suites

Run each suite from its folder and record the exact command, exit code, and the summary lines.

- Backend (from `backend/`): `dotnet test`
- Frontend (from `frontend/`): `npx ng test --watch=false --browsers=ChromeHeadless`

If a suite fails to build or run, that is a FAIL. Record the first error lines as evidence. Do not try to fix it.

## 2. Read the diff

- If `git rev-parse --verify HEAD` succeeds, run `git diff HEAD` and `git status --short`.
- If there is no commit yet, run `git status --short` and `git diff` plus `git diff --cached`, and read the new files directly, because the repo has no baseline to diff against.

Note every changed or added test file and every changed production file.

## 3. Check for weakened tests

A test was weakened if the change makes it easier to pass without making the code more correct. Flag any of these:

- A test, `[Fact]`, `[Theory]`, or `it(...)` was deleted, skipped (`[Fact(Skip=...)]`, `xit`, `describe.skip`, `it.skip`), or marked pending.
- An assertion was removed, loosened (`Assert.NotNull` replacing an exact value check, `toBeTruthy` replacing `toEqual`), or replaced with a weaker check.
- An expected value was changed to match the new output without a justification in the code or the request.
- A `try/catch` or `.catch` was added around the code under test so failures are swallowed.
- Test setup was changed to skip the code path being tested.

If the diff changes an expected value, check that the requirement supports the new value. If it can't be confirmed, report it as a suspected weakening, not a confirmed one.

## 4. Report

Output a single report in this shape:

```
VERDICT: PASS | FAIL

Backend tests:  <command> -> exit <code>, <passed>/<failed>/<skipped>
Frontend tests: <command> -> exit <code>, <passed>/<failed>/<skipped>
Diff reviewed:  <N> files (<list of paths>)
Weakened tests: none | <file:line — what was weakened and how>
Evidence:       <relevant output lines for every failure or flag>
```

Rules for the verdict:
- FAIL if either suite fails, or if any weakened test is confirmed.
- FAIL if a suspected weakening can't be justified from the request.
- PASS only when both suites pass and no weakening is found.

Quote the actual command output. Don't summarize a failure as "some tests failed" without the lines that show it.
