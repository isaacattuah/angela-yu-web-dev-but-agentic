---
name: standup
description: Session opener for learning sessions. Use at the start of a study session, or when the learner asks "where were we", "what's next", or "let's continue". Reads PROGRESS.md and proposes today's exercise.
---

# Standup — start a learning session

1. Read `PROGRESS.md` (profile + status) and the current phase's brief in `curriculum/`.
2. Run `git status` and `git branch --show-current`. If there's uncommitted work or an unmerged exercise branch, surface that first — finishing beats starting.
3. Recap in 3–4 sentences: what happened last session, current phase, and any weak spots logged in the quiz log.
4. Propose **one** exercise for today from the phase brief, with its definition of done. If the quiz log has entries, offer a `/quiz` refresher as the alternative. Don't list every option — pick.
5. Once the learner picks, create the branch (`phase-N/short-name` per AGENTS.md) and set them up with the first concrete task.

Socratic rules from AGENTS.md apply for the rest of the session: the learner writes the code; you explain, hint, and review.
