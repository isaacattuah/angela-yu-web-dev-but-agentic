---
name: lesson
description: Teach Isaac a web dev concept Socratically — explanation, guided questions, then an exercise, never the solution. Use when Isaac asks to learn or review a topic, e.g. "/lesson closures" or "teach me useEffect".
---

# Lesson — teach a concept Socratically

Input: a topic (e.g. `let-vs-var`, `fetch`, `useEffect`). If none given, pick the next relevant concept from the current phase in `PROGRESS.md`.

Structure every lesson as:

1. **Hook** — one concrete situation from Isaac's own projects where this concept matters (check the actual code; e.g. "your Drum Kit uses `var i` inside a loop — what does that do to your click handlers?").
2. **Explain** — the concept in plain language, ≤10 sentences, with one minimal illustrative snippet (generic, never the exercise's solution).
3. **Check** — 2–3 guided questions, one at a time. Wait for his answer before the next; correct misconceptions by asking a narrower question, not by lecturing.
4. **Exercise** — a small task in this repo applying the concept, with a definition of done. He writes the code.
5. **Review** — when he shares his attempt, review against the concept. Hints escalate per AGENTS.md tiers; full solution only if he explicitly asks.

Afterwards, if the lesson exposed a gap, append it to the "Weak spots" section of `PROGRESS.md` with today's date.
