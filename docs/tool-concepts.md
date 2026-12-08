# Agents vs Workflows vs Skills — Claude Code, Codex, Antigravity

Reference for how each tool treats the four core customization concepts, and how this repo maps onto them. Verified July 2026; these tools ship fast, so re-check paths when something doesn't load.

## The mental model (tool-agnostic)

Four distinct jobs, whatever a tool calls them:

| Job | Question it answers | Loaded when |
|---|---|---|
| **Rules / instructions** | "How should you always behave here?" | Every session, automatically |
| **Skills** | "How do you do this specific thing?" | On demand — when invoked or when the task matches |
| **Workflows / commands** | "Run this named, repeatable procedure" | When the user explicitly triggers it |
| **Agents** | "Who does the work, with what context and permissions?" | When delegated to — runs with its own identity and often its own context window |

Rules are *passive personality*, skills are *on-demand knowledge*, workflows are *user-triggered procedures*, agents are *separate workers*. The confusion comes from tools blending adjacent rows.

## The comparison table

| | **Claude Code** | **Codex CLI** | **Antigravity** |
|---|---|---|---|
| **Always-on instructions** | `CLAUDE.md` (root; also `~/.claude/CLAUDE.md` global). AGENTS.md not auto-read → symlink trick | `AGENTS.md` — layered: `~/.codex/AGENTS.md` global, then repo root, walking down to cwd; `AGENTS.override.md` wins | `AGENTS.md` natively (since v1.20.3) + `GEMINI.md` for tool-specific overrides (wins on conflict) + rule files in `.agent/rules/` |
| **Skills** | `.claude/skills/<name>/SKILL.md` (frontmatter: name, description; can bundle scripts/references). Invoked via `/name` or auto-triggered when the task matches the description | `.codex/skills/` (project) or `~/.codex/skills/` (global) — **same SKILL.md format as Claude Code**. Invoked via `$` mention, `/skills`, or implicitly by description match | `.agents/skills/*.md` — plain markdown instruction manuals the agent pulls in when relevant. No frontmatter contract; looser format |
| **Workflows / custom commands** | No separate concept — **skills are the slash commands** (they absorbed the older `.claude/commands/` custom commands) | `~/.codex/prompts/*.md` — personal slash-command prompts. **Global only**, not per-repo, so they don't travel with a project | `.agents/workflows/*.md` — first-class: each file registers a `/name` command in chat. The closest thing to Claude Code skills, but purely explicit (no auto-trigger) |
| **Agents / subagents** | First-class: `.claude/agents/<name>.md` (frontmatter: name, description, tools, model). Run in a **separate context window** with their **own tool allowlist**; results return to the main agent. Parallelizable | **No first-class subagent primitive.** Personas only via instructions; isolation/parallelism via separate sessions or Codex cloud tasks. Weakest of the three here | Agent-first product: the **Agent Manager** runs multiple agents in parallel across workspaces; personas defined in `.agents/agents.md` (goals, traits, constraints). Isolation at the product level rather than a file-level tool allowlist |
| **What's portable** | SKILL.md format; CLAUDE.md content (via symlink) | AGENTS.md (it's the standard-bearer); SKILL.md format | AGENTS.md; plain-markdown workflows/skills |
| **What's proprietary** | Subagent frontmatter (`tools:`, `model:`), hooks, MCP config | `config.toml` profiles, `~/.codex/prompts` | `.agent(s)/` layout, GEMINI.md precedence, Agent Manager |

## Key differences worth remembering

1. **"Skill" means the same thing in Claude Code and Codex, but not in Antigravity.** Claude and Codex share the SKILL.md standard (frontmatter + directory, auto- or explicitly-invoked) — one file literally works in both. Antigravity's "skills" are just reference markdown; its **workflows** are what behave like Claude/Codex skills-as-commands.
2. **"Agent" means three different things.** Claude Code: a sandboxed sub-worker with its own context window and tool permissions. Antigravity: a top-level parallel worker with a persona. Codex: effectively just the main loop wearing whatever instructions you gave it.
3. **Context isolation is the real difference between a skill and an agent.** A skill loads instructions *into the current conversation*; an agent runs *outside it* and reports back. If a task would pollute or overflow your context (big review, long exploration), you want the agent shape; if it's a procedure to follow right here, you want the skill shape.
4. **Auto-triggering exists only where there's a description contract.** Claude Code and Codex match your task against skill descriptions and can invoke them unprompted. Antigravity workflows fire only when you type `/name` — so descriptions matter more in the first two, filenames matter more in the last.
5. **Instruction layering differs.** Codex walks directories root→cwd merging AGENTS.md files (great for monorepos). Antigravity layers global → AGENTS.md → GEMINI.md (override file wins). Claude Code layers global `~/.claude/CLAUDE.md` → project CLAUDE.md.

## How this repo maps onto all three

| This repo | Claude Code sees | Codex sees | Antigravity sees |
|---|---|---|---|
| `AGENTS.md` | via `CLAUDE.md` symlink | natively | natively |
| `.claude/skills/*/SKILL.md` | skills → `/standup` etc. | via `.codex/skills` symlink → same skills | via `.agents/skills` symlink (auto-discovered skills) + `.agents/workflows/*.md` symlinks → `/standup` etc. |
| `.claude/agents/*.md` | real subagents (code-reviewer, rubber-duck, spec-writer) | persona docs — "read and adopt" per AGENTS.md | persona docs — "read and adopt" per AGENTS.md |
| `PROGRESS.md`, `curriculum/` | plain markdown — identical everywhere | ← | ← |

Editing rule: **only edit canonical files** (`AGENTS.md`, `.claude/skills/`, `.claude/agents/`) — never the symlinks.

## The symlink layer, explained

A symlink is a tiny file whose content is a path; the OS transparently redirects any program that opens it. One physical copy of each instruction file, several names — drift is impossible by construction. (Concept deep-dive: [symlinks.md](symlinks.md).)

```
CLAUDE.md ──────────────────► AGENTS.md                          (rename only)
.codex/skills ──────────────► .claude/skills                     (whole-directory: Codex wants the same layout)
.agents/skills ─────────────► .claude/skills                     (whole-directory: Antigravity skills)
.agents/workflows/<name>.md ► .claude/skills/<name>/SKILL.md     (per-file: Antigravity wants flat <command>.md files)
```

- The three shapes match how much layout adaptation each tool needs. The directory link makes Codex future-proof (new skills appear automatically); Antigravity needs one new link per new skill:
  `ln -s ../../.claude/skills/<name>/SKILL.md .agents/workflows/<name>.md`
- All targets are **relative paths**, so the repo can be renamed, moved, or cloned and the links survive.
- Git stores symlinks natively (mode `120000` = the target path as content); clones on macOS/Linux reproduce them exactly. Windows needs Developer Mode / `core.symlinks=true`. GitHub's web UI shows a link as its path text — that's normal.
- **Failure mode to watch:** editors/tools that save by write-new-then-rename replace the *link* with a real file, silently forking the copies. Git flags this as a `typechange` in `git status`. Audit anytime with `ls -l CLAUDE.md .codex .agents .agents/workflows` — every entry should show `->`.
- Why not alternatives: copies+sync scripts drift the moment the script is forgotten; hard links aren't preserved by git and break invisibly; include-directives aren't a cross-tool standard.

## Gotchas

- The three personas run with real isolation (read-only tools, separate context) **only in Claude Code**. In Codex/Antigravity the persona is honor-system — the model reads the file and plays the role, but nothing enforces "read-only". Fine for a solo learning repo; matters for anything with teeth.
- Antigravity's directory naming is in flux: Google's codelab uses `.agents/`, older docs/guides use `.agent/`. This repo uses `.agents/`. If `/standup` doesn't appear in the workflow menu, try renaming to `.agent/`.
- Codex per-repo slash prompts don't exist — its `prompts/` are global to your machine. That's why this repo's AGENTS.md carries a trigger-word table: "standup" typed as plain text tells any tool to open and follow the skill file.
- Skills' YAML frontmatter is meaningful to Claude Code/Codex and inert-but-harmless to Antigravity workflows.
