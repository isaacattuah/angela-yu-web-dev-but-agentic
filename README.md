# Angela Yu Web Dev — But Agentic 🤖

A fork-friendly **learning workspace** for [Angela Yu's Complete Web Development Bootcamp](https://www.udemy.com/course/the-complete-web-development-bootcamp/), rebuilt for the agentic era: open it in **Claude Code, Codex, or Antigravity** and your coding agent becomes a Socratic tutor — it explains, sets exercises, quizzes you, and reviews your work, but **you write every line of code**.

Started as one learner's course folder (2018 → today); now a reusable system anyone can fork.

## How it works

```
welcome  →  first-timer tour; personalizes the workspace after a fork
standup  →  opens a session: recaps progress, proposes today's exercise
lesson   →  teaches a concept Socratically (hook → explain → check → exercise)
quiz     →  5-question spaced recall; logs your weak spots
review-my-code → senior-dev critique of your work: hints, never rewrites
modernize      → guided refactor of an old project into modern JS
wrapup   →  you write the commit + PR description; it reviews them, merges, logs
```

Three personas back this up: a strict read-only **code-reviewer**, a **rubber-duck** that only asks questions when you're stuck, and a **spec-writer** that turns curriculum phases into realistic tickets.

All state lives in git-tracked markdown — `PROGRESS.md` (who you are, where you are), `curriculum/` (six phases: modernize old JS → APIs/fetch → React → testing → databases & auth → ship) — so you can start a session in one tool and finish it in another.

## Works across agentic tools

One canonical set of files; each tool's entry point is a symlink:

| Tool | Reads |
|---|---|
| Claude Code | `CLAUDE.md → AGENTS.md`, skills in `.claude/skills/` |
| Codex CLI | `AGENTS.md` natively, `.codex/skills → .claude/skills` |
| Antigravity | `AGENTS.md` natively, `.agents/skills → .claude/skills`, `.agents/workflows/* → SKILL.md files` |

Why it's built this way: [docs/tool-concepts.md](docs/tool-concepts.md). How the symlinks work: [docs/symlinks.md](docs/symlinks.md).

## Quickstart

```bash
git clone https://github.com/isaacattuah/angela-yu-web-dev-but-agentic
cd angela-yu-web-dev-but-agentic
# open in Claude Code / Codex / Antigravity, then:
/welcome
```

`welcome` gives you the tour; if you forked, it interviews you and rewrites `PROGRESS.md` so the workspace tracks *your* course progress, goals, and pace — from "never started" to "just need React". Then `standup` starts your first session.

## Make it yours

- The project folders (`Drum Kit/`, `TinDog/`, `Node/`, …) and study guides are the original author's course work — keep them as worked examples or delete them; `welcome` will ask.
- The teaching rules live in [AGENTS.md](AGENTS.md); the curriculum in [curriculum/](curriculum). Both are plain markdown — edit to taste.
- Add your own skills in `.claude/skills/<name>/SKILL.md` (plus one symlink in `.agents/workflows/` for Antigravity — Codex picks them up automatically).

## Credits & license

Course structure follows Angela Yu's Complete Web Development Bootcamp — not affiliated; course materials are not included (go buy it, it's great). Everything else: [MIT](LICENSE).
