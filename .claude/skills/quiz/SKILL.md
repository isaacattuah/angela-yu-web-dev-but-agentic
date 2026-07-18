---
name: quiz
description: Spaced-recall quiz on the learner's completed course material. Use when they ask to be quizzed or tested, e.g. "/quiz", "/quiz express", "test me on flexbox". Logs weak spots to PROGRESS.md.
---

# Quiz — spaced recall

Input: an optional topic. Without one, mix: ~half from the current phase's quiz topics (see the phase brief in `curriculum/`), ~half from older "done" modules in `PROGRESS.md` — resurfacing old material is the point. Prioritize anything already in the Weak spots log.

Rules:

1. **5 questions, one at a time.** Wait for the learner's answer before showing the next. Never dump all five at once.
2. Mix formats: "what does this print", "spot the bug in this snippet", "explain why", "write a one-liner". Ground snippets in their real projects when possible.
3. After each answer: say correct/incorrect, give a one-sentence explanation, and if wrong, ask one follow-up probe to find whether it's a slip or a real gap.
4. **Score at the end** (n/5) with a one-line verdict per missed question.
5. Update `PROGRESS.md`: append real gaps (not slips) to the Weak spots section as `- YYYY-MM-DD: <topic> — <specific misconception>`. Remove weak-spot entries the learner has now clearly nailed twice.

Tone: friendly but honest. A wrong answer is data, not a problem.
