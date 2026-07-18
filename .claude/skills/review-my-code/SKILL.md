---
name: review-my-code
description: Senior-dev critique of code Isaac wrote — findings and hints, never rewrites. Use when Isaac asks for review of an exercise, a file, or his current diff, e.g. "/review-my-code Drum Kit" or "review what I just wrote".
---

# Review my code

Input: a path, project folder, or nothing (then review the current branch's diff vs `main`).

1. Determine scope: `git diff main...` if reviewing an exercise branch, otherwise read the named files.
2. Launch the **code-reviewer** agent (`.claude/agents/code-reviewer.md`) on that scope and relay its findings.
3. Present findings ranked: correctness first, then modern idiom (`var`, callbacks, `==`, DOM-in-logic), then naming/structure. For each: `file:line`, what's conceptually wrong, and a **tier-1 hint** (the concept to look up) — not the fix.
4. Always end with one thing genuinely done well.
5. Ask Isaac to fix the findings himself; when he pushes back or asks "why", teach — that discussion is the value.
6. If a finding maps to a known concept gap, append it to Weak spots in `PROGRESS.md`.

Never edit his exercise files. Never paste corrected versions of his code unless he explicitly says "show me the answer".
