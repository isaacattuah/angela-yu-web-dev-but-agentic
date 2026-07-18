# Isaac's Web Dev Study Guide
*Built from your actual progress in this folder, aimed at making you a useful HarnessAmp contributor.*

---

## Part 1 — What you've already done

I walked through every project folder. Here's the honest map of where you are.

### Front-end fundamentals — solid

| Project           | What it proves you can do                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------- |
| `CssDemoSite/`    | Basic HTML structure, CSS box model, classes/ids, image assets, favicon.                  |
| `TinDog/`         | A full Bootstrap-based responsive landing page. This is the capstone of the HTML/CSS section. |
| `PersonalWebsite/`| You actually shipped this (CNAME for `isaacattuah.com`, multiple pages, SCSS in the README). Real deployment experience. |

### Vanilla JavaScript & DOM — solid

| Project       | What it proves                                                                                 |
| ------------- | ---------------------------------------------------------------------------------------------- |
| `DiceGame/`   | `Math.random`, `querySelector`, `setAttribute`, conditional logic on the DOM.                  |
| `Drum Kit/`   | `addEventListener`, `forEach`, `keydown` handling, `Audio` constructor, switch statements, dynamic class toggling. |

### jQuery — done

| Project                    | What it proves                                                                |
| -------------------------- | ----------------------------------------------------------------------------- |
| `JQuery/index.js`          | Selectors, chaining, `.css`, `.attr`, `.click`, `.keypress`, `.on('mouseover')`. |
| `Simon Game/game.js`       | A real game using jQuery — `$.fadeIn/Out`, dynamic state arrays, recursion via `setTimeout`, sound triggering. This is the jQuery section's capstone and you finished it. |

### Node.js — done through Express + EJS

| Folder                                      | What's there                                                                 |
| ------------------------------------------- | ---------------------------------------------------------------------------- |
| `Node/Native Modules/`                      | `fs.readFile` / `fs.writeFile`. CommonJS `require`.                          |
| `Node/NPM/`                                 | Installing third-party packages (`sillyname`, `superheroes`), ES module imports. |
| `Node/QR Code Project/`                     | Real CLI app: `inquirer` prompt → `qr-image` → `fs` write. End-to-end practice. |
| `Node/Express Server/`                      | Basic Express app, multiple GET routes, listening on a port.                 |
| `Node/Postman/`                             | All five HTTP verbs (GET/POST/PUT/PATCH/DELETE) tested against an Express server. |
| `Node/Middleware/`                          | `body-parser`, `__dirname` reconstruction in ESM, `res.sendFile`, custom middleware function. |
| `Node/EJS/Basics, Passing Data, Tags, Partials, Band Generator Project/` | Complete EJS templating: `res.render`, passing data, tags, header/footer partials, the Band Generator project. |
| `Node/Secrets Website/`                     | Auth-flavored middleware: a password-checking middleware that gates a "secret" page. Crude, but it shows you understand the request pipeline. |

### Bottom line

You've completed roughly the **first 70%** of Angela Yu's Web Development Bootcamp:
HTML → CSS → Bootstrap → JS → jQuery → Node → Express → EJS → Middleware → simple auth.

That's actually the entire foundation. The remaining 30% is where the production-shaped skills live, and it's also exactly the part HarnessAmp uses every day.

---

## Part 2 — What's left in the course

Roughly the order Angela Yu teaches it, with a one-line "why you'd care":

1. **APIs & `fetch`** — calling external HTTP APIs from a Node server (or browser). You've done routes that *receive* requests; the missing half is *making* them. **Directly used in HarnessAmp's HTTP runner.**
2. **Databases — PostgreSQL** (the modern Angela Yu sequence) or **MongoDB + Mongoose**. Most agent-eval tools eventually need to persist runs.
3. **Real authentication** — sessions, `bcrypt`, `passport`, OAuth (GitHub login). HarnessAmp already has `/api/auth/github/start` — same pattern.
4. **React** — the biggest section. Components, state, hooks, Vite. HarnessAmp doesn't ship React in the bundle I saw, but every neighboring tool does and the patterns transfer.
5. **Deployment** — Vercel, Render, Cloud Run. You've done static (`isaacattuah.com`); the next step is shipping a Node server.
6. **Web3** *(skip — not relevant to HarnessAmp).*

If your only goal is contributing to HarnessAmp, you can **skip databases and Web3** for now. The shortest path is APIs → real auth → a tiny React refresher → deployment.

---

## Part 3 — From your skill set to a HarnessAmp contributor

What I learned about HarnessAmp during today's smoke test:

- **Front-end:** Vite-built bundle, vanilla JS (DOM ids like `#run-demo`, `#runner-endpoint`), Tailwind (loaded from CDN — they should fix that), hosted on Vercel.
- **Auth:** GitHub OAuth via `/api/auth/github/start`.
- **Backend "HTTP runner":** A separate service (Cloud Run) that the browser POSTs to at `/harnessamp` with a JSON mutation pack and is supposed to respond with `{ "observations": [...] }`. CORS preflight needs to work.
- **The contract is small and well-defined.** That's the gift — you don't need to understand the whole codebase to help.

### The skill gaps that actually block you from contributing

In rough order of return on investment:

1. **`fetch` + JSON + CORS.** You hit this today. You now know what "Failed to fetch" vs "HTTP 404" means in practice. Lock that in by writing one tiny project (Part 4).
2. **Modern JavaScript** — `async/await`, `const`/`let`, arrow functions, destructuring, ES modules. Your code is mostly `var` and callbacks. The HarnessAmp bundle is all modern syntax.
3. **Git & GitHub workflow** — branches, pull requests, code review etiquette, writing a useful commit message. This is the actual mechanic of "contributing." Not in the Angela Yu course. Use the GitHub Skills site (skills.github.com) — it's free and takes a weekend.
4. **Browser DevTools fluency** — Network tab, console, breakpoints, "Copy as fetch", inspecting CORS headers. We did this today — keep practicing.
5. **Writing a tiny test** — at minimum, learn one of `vitest`, `jest`, or `playwright`. HarnessAmp is *literally a testing tool* — a contributor who can't write tests is awkward. Vitest is the easiest entry; Playwright is what you'd use for browser-side checks.
6. **TypeScript basics** — you don't need to write it, but you need to read it. Interfaces, type annotations, `.ts` vs `.tsx`.
7. **React basics** — only if HarnessAmp's code is React. From what I saw it's vanilla, but adjacent agent-tooling projects all use React, so it's a fair bet for your friend's later contributions.

---

## Part 4 — A practice plan that gets you contributor-ready

Six small projects, each one designed so the next one builds on it. Aim for one per week; this is six weeks of evening work.

### Week 1 — `fetch` + a public API
**Build:** A page with one input ("city name") and a button that calls a free weather or quote API and renders the JSON result on the page. No framework.
**Why:** This is the one skill missing from your front-end resume. You've done DOM and you've done Express; you've never glued the two halves with `fetch`.
**Stretch:** Handle the loading state and the error state. Display "Failed to fetch" vs "HTTP 404" vs the real data — the same three states you saw in the HarnessAmp runner today.

### Week 2 — A Node API with CORS that the Week 1 page can actually call
**Build:** An Express server with `POST /echo` that takes JSON and returns `{ "received": <body>, "at": <timestamp> }`. Add the three CORS headers we saw today (`Access-Control-Allow-Origin`, `-Methods`, `-Headers`) and an `OPTIONS` handler.
**Why:** This is exactly the missing piece on the HarnessAmp Cloud Run service. If you can build the toy, you can fix the real one.
**Stretch:** Deploy it (Render free tier or Vercel serverless) so your Week 1 page can actually hit it from a browser.

### Week 3 — Rewrite Drum Kit (or DiceGame) in modern JS
**Build:** Take your existing `Drum Kit/index.js`. Replace every `var` with `const`/`let`. Replace `function handleClick()` with arrow functions. Use a `Map` instead of the switch. Split it into modules with `import`/`export`.
**Why:** You'll read modern JS daily as a contributor. Translating your own code is the fastest way to internalize it.

### Week 4 — Write tests for one of your projects
**Build:** Add Vitest to your DiceGame. Extract the "who wins" logic into a pure function (`decideWinner(d1, d2)`). Write five tests: player 1 wins, player 2 wins, draw, edge case 1 vs 6, edge case 6 vs 1.
**Why:** Once you've written *one* test, the test mindset clicks. From there you can write tests for HarnessAmp's mutation logic, runner adapters, etc.
**Resource:** Vitest's docs (vitest.dev) — the "Getting Started" page is enough.

### Week 5 — Browser automation with Playwright
**Build:** A Playwright script that opens `https://harnessamp.vercel.app/#demo`, clicks "Run Diagnosis", and asserts that the gate badge reads `BLOCK`. Save it. Run it twice to make sure it's stable.
**Why:** This is the *actual* kind of test HarnessAmp would accept as a contribution: an end-to-end check that the demo flow doesn't regress. It's also a portfolio piece.
**Resource:** `npm init playwright@latest` walks you through everything.

### Week 6 — Build a "runner adapter" that actually conforms to HarnessAmp's contract
**Build:** Take your Week 2 server. Change `POST /echo` to `POST /harnessamp`. When it receives the mutation pack, return:
```json
{ "observations": [
  { "variantId": "prompt-visible", "passed": true, "score": 92, "latencyMs": 100, "notes": "ok" }
]}
```
Hard-code one observation per variantId you find in the request body. Deploy it. Plug its URL into HarnessAmp's "HTTP runner endpoint" field. Watch the badge flip from "Failed to fetch" to "Loaded N runner observations · Robustness Gap updated".
**Why:** *This is a real contribution-shaped artifact.* You can put it on GitHub as `harnessamp-example-runner-node` and submit it as an example/demo PR. It is the smallest possible useful thing a contributor can build for this project.

---

## Part 5 — How to actually start contributing once you're ready

1. **Find the HarnessAmp repo on GitHub.** The site links to `/api/auth/github/start` and has GitHub login — there's an org. Search GitHub for "harnessamp."
2. **Read the README and CONTRIBUTING.md** — every project has one. Look for a `good-first-issue` label.
3. **Open an issue before opening a PR** for anything substantial. Even something like "the demo runner endpoint defaults to a URL that returns Failed to fetch — should it ship as empty?" is a real, useful issue. (You found that today.)
4. **Start with documentation or examples.** A "how to write a runner adapter in Node" guide based on Week 6 above is exactly the kind of contribution maintainers love and rarely have time to write themselves.
5. **Then move to tests.** Your Week 5 Playwright script is a PR. Your Week 4 mindset (extract pure function → test it) applies anywhere in the codebase.
6. **Then go after small bugs.** The two small ones from today's smoke test — `GAP BAND` showing `--`, the Tailwind CDN warning — are perfect first issues if no one has filed them.

---

## TL;DR

You have the full HTML / CSS / vanilla-JS / jQuery / Node / Express / EJS / middleware foundation done. What's missing for HarnessAmp specifically is: `fetch`/CORS in practice, modern JS syntax, Git workflow, a testing framework (Vitest or Playwright), and reading TypeScript. The six weekly projects above take you from where you are to "can credibly open a PR." The Week 6 project — a Node runner adapter that returns the real `{ observations: [...] }` envelope — is itself a contribution.
