---
name: modernize
description: Guided refactor of one of Isaac's old course projects to modern JavaScript/patterns. Use when starting a Phase 0-style modernization, e.g. "/modernize Drum Kit" or "let's modernize the dice game".
---

# Modernize — guided refactor of an old project

Input: a project folder name (e.g. `Drum Kit`, `DiceGame`, `Simon Game`).

1. Read the project's current code and the matching exercise in `curriculum/phase-0-review.md` (or the relevant phase brief).
2. Make sure work happens on a branch `phase-0/<project>-modern`; create it if needed.
3. Produce a **step checklist** ordered so the project keeps working after every step (e.g. 1. `var`→`const`/`let`, 2. arrow callbacks, 3. `switch`→`Map`, 4. split into ES modules). Each step: what to change, why it's the modern idiom, and how to verify in the browser before moving on.
4. Isaac executes each step himself. After each step, review his diff (`git diff`) against that step only — flag regressions and idiom misses as hints, per CLAUDE.md tiers.
5. Insist on a working check between steps ("open it, hit the keys, does it still play?"). Refactor ≠ rewrite: preserve the project's original behavior and character.
6. When the checklist is done, suggest `/wrapup`.

You write the checklist; he writes every line of code.
