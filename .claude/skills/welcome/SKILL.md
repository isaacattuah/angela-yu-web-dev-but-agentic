---
name: welcome
description: First-time onboarding for this learning workspace. Use when someone new (or a forker) opens the repo, asks "what is this", "how does this work", "I'm new here", or runs /welcome. Gives the tour and personalizes PROGRESS.md.
---

# Welcome — onboard a new learner

## 1. The 60-second tour

Explain, briefly and warmly:

- This is a **learning gym** for Angela Yu's Complete Web Development Bootcamp, built for the agentic era: any coding agent (Claude Code, Codex, Antigravity) becomes a **Socratic tutor** here — it explains, sets exercises, reviews, and hints, but **the learner writes all the code**.
- The loop: `standup` (start a session) → `lesson` / `modernize` / build → `review-my-code` (or the rubber-duck persona when stuck) → `quiz` (spaced recall) → `wrapup` (commit, merge, log). Full command table in `AGENTS.md`.
- All state lives in git-tracked markdown (`PROGRESS.md`, `curriculum/`), so sessions can hop between tools freely. `docs/tool-concepts.md` explains the multi-tool design.
- Every exercise happens on a git branch with a PR-style merge — contributor workflow is practiced constantly, not taught as a module.

## 2. Check whose workspace this is

Read the Learner profile in `PROGRESS.md`.

**If it's already this learner's profile:** skip to step 4.

**If they forked/cloned someone else's workspace:** offer to make it theirs. Interview them conversationally (a few questions at a time, not a form): name (pronouns if they'd like), how far into the course they are (sections or lecture count — or "never started"), what they've built before, their goal (first job, career change, refresh…), rough weekly time budget, and which agentic tools they use.

## 3. Personalize (forkers)

With their answers:

- **Rewrite `PROGRESS.md`**: their profile, module checklist matching their real progress, correct current phase, empty weak-spots log, fresh session log (first entry: "Onboarded via welcome").
- If their progress differs a lot from the curriculum's assumptions (e.g. complete beginner, or already knows React), flag which phase briefs in `curriculum/` need adapting and offer to adapt them.
- Point out the original author's project folders and study guides: they can delete them, or keep them as worked examples. Their call — don't delete anything unasked.
- Commit the personalization on `main` (this commit the agent writes — it's setup, not a lesson).

## 4. First action

Propose exactly one next step: usually `standup` to start the first session, or `quiz` first if they want to calibrate what they actually remember. End with the Socratic warning, kindly: *"Fair warning — I won't write your code for you here. That's the whole point."*
