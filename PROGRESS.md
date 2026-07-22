# Progress Tracker

> Source of truth for the learner's identity and state. `/standup` reads this; `/quiz` and `/wrapup` update it.
> **Forked this repo?** Run `welcome` to replace this profile and progress with yours.

## Learner profile

- **Name:** Isaac Attuah — repo author · [isaacattuah.com](https://isaacattuah.com)
- **Background:** Working through Angela Yu's bootcamp on and off since 2018; shipped a personal site via GitHub Pages; solid through Node/Express/EJS but out of practice.
- **Goal:** Broad relearning for the agentic era — modernize old projects, build the remaining course topics, practice contributor workflow throughout.
- **Tools:** Claude Code, Codex, Antigravity.

## Status

- **Course:** 237 / 386 lectures (~61%)
- **Current phase:** Phase 0 — Review by modernizing
- **Last session:** 2026-07-22 — Built and merged the JokeAPI capstone (Express/Axios/EJS) on `phase-1/jokeapi-capstone`.
- **Next up:** `phase-0/drum-kit-modern` is still open (var→const, arrow functions, and switch→Map are done; the ES-modules split is the one remaining item before it can merge). Finish that, or continue with the formal Phase 1 exercises (weather-app, echo-api) in `curriculum/phase-1-apis.md`.

## Phase roadmap

- [ ] **Phase 0 — Review by modernizing** → [curriculum/phase-0-review.md](curriculum/phase-0-review.md)
- [ ] **Phase 1 — APIs & fetch** → [curriculum/phase-1-apis.md](curriculum/phase-1-apis.md)
- [ ] **Phase 2 — React** → [curriculum/phase-2-react.md](curriculum/phase-2-react.md)
- [ ] **Phase 3 — Testing** → [curriculum/phase-3-testing.md](curriculum/phase-3-testing.md)
- [ ] **Phase 4 — Databases & auth** → [curriculum/phase-4-data-auth.md](curriculum/phase-4-data-auth.md)
- [ ] **Phase 5 — Ship it** → [curriculum/phase-5-ship.md](curriculum/phase-5-ship.md)

## Course modules

### Done (lectures 1–~237)
- [x] HTML fundamentals — `CssDemoSite`, `PersonalWebsite`
- [x] CSS: box model, selectors, layout — `CssDemoSite`, `PersonalWebsite`
- [x] Bootstrap — `TinDog`
- [x] JavaScript + DOM — `DiceGame`, `Drum Kit`
- [x] jQuery — `JQuery`, `Simon Game`
- [x] Node.js basics — `Node/Native Modules`, `Node/NPM`, `Node/QR Code Project`
- [x] Express: routing, HTTP verbs, middleware — `Node/Express Server`, `Node/Postman`, `Node/Middleware`
- [x] EJS templating + partials — `Node/EJS` (incl. Band Generator)
- [x] Basic auth-flavored middleware — `Node/Secrets Website`

### Remaining (~149 lectures)
- [ ] APIs: `fetch`, JSON, axios, public APIs
- [ ] Git & GitHub workflow (practiced continuously via branch-per-exercise here)
- [ ] PostgreSQL + persistence
- [ ] Authentication: sessions, bcrypt, passport, OAuth
- [ ] React: components, props, state, hooks
- [ ] Deployment (servers, not just static)
- [ ] ~~Web3~~ (skipping — not relevant to goals)

## Weak spots (quiz log)

_`/quiz` appends dated entries here when answers reveal gaps._

## Session log

| Date | Branch | What happened |
|---|---|---|
| 2026-07-18 | main | Workspace setup: git init, CLAUDE.md, curriculum, skills, agents (Claude Code) |
| 2026-07-18 | main | Multi-tool setup: AGENTS.md canonical, symlinks for Claude Code/Codex/Antigravity (Claude Code) |
| 2026-07-18 | main | Learned symlinks hands-on (kernel redirect, write-through, rename-clobber) → docs/symlinks.md (Claude Code) |
| 2026-07-18 | main | Made fork-friendly (welcome skill, README, MIT) and published to github.com/isaacattuah/angela-yu-web-dev-but-agentic (Claude Code) |
| 2026-07-21 | phase-0/drum-kit-modern | Drum Kit: var→const, handleClick→arrow function (fixed `this`/declaration-order bugs along the way), switch→Map. ES-modules split still open. (Claude Code) |
| 2026-07-22 | phase-1/jokeapi-capstone → main | Built Angela Yu's JokeAPI capstone (Express/Axios/EJS, spec'd via spec-writer agent): form→joke flow, single/twopart joke handling, validation, error handling, README. Merged. Renamed `Projects/` → `API/` for section-name folder convention. (Claude Code) |

## Reference

- [STUDY-GUIDE.md](STUDY-GUIDE.md) — detailed per-project assessment + HarnessAmp contributor path
- [ANGELA_YU_PROGRESS_STUDY_GUIDE.md](ANGELA_YU_PROGRESS_STUDY_GUIDE.md) — earlier progress review
