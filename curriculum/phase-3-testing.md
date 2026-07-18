# Phase 3 — Testing

**Goal:** Not covered by the course, but flagged by both study guides as your highest-ROI professional gap. Learn to prove behavior instead of eyeballing it: unit tests, component tests, one end-to-end test.

## Exercises

### 1. Vitest units on DiceGame — branch `phase-3/dicegame-tests`
- Install Vitest in the modernized DiceGame.
- Test `decideWinner` (extracted in Phase 0): player 1 wins, player 2 wins, draw, 1-vs-6, 6-vs-1.
- **Definition of done:** `npm test` green; you intentionally break the function and watch the right test fail.

### 2. Component tests on the Bug Tracker — branch `phase-3/bug-tracker-tests`
- React Testing Library: render tests, filter behavior, form submission, and an API-failure test with the network mocked (MSW or a mocked fetch).
- **Definition of done:** success and failure paths both covered; tests pass with the real API stopped.

### 3. One Playwright e2e — branch `phase-3/e2e`
- `npm init playwright@latest`; one script that opens the bug tracker, creates an issue, and asserts it appears in the list. Run it twice to check stability.
- **Definition of done:** stable green run twice in a row.

### 4. Regression-test drill
- Introduce a real bug on a branch, reproduce it, write the failing test *first*, then fix. This is the contributor habit in miniature.

## Quiz topics
Unit vs integration vs e2e, what makes a good assertion, why mock the network, test-first vs test-after, flaky tests.

## Exit criteria
All test suites green; you can explain what each layer of the pyramid catches that the others don't.
