# Phase 1 — APIs & fetch

**Goal:** Close the biggest single gap in your frontend skills: you've built servers that *receive* requests, but never client code that *makes* them. Learn `fetch`, JSON, async/await, and CORS by building both halves.

## Course alignment
Watch Angela Yu's API section (fetch/axios, public APIs) alongside this phase.

## Exercises

### 1. Weather (or quote) lookup page — `Projects/weather-app/`
Branch `phase-1/weather-app`. Plain HTML + JS, no framework.
- One input (city), one button; on click, `fetch` a free API and render the result.
- Handle all three states explicitly: **loading**, **error** (distinguish "failed to fetch" from HTTP 4xx/5xx), and **success**.
- Use `async`/`await`, not `.then` chains.
- **Definition of done:** you can unplug wifi, type a bad city, and type a good city, and get three visibly different, correct states.

### 2. Your own API with CORS — `Projects/echo-api/`
Branch `phase-1/echo-api`. Express server with:
- `POST /echo` → returns `{ received: <body>, at: <timestamp> }`.
- Working CORS: the three headers + `OPTIONS` preflight handling, so the Week-1 page (served from a different origin) can call it.
- **Definition of done:** the weather page (or a new form page) successfully POSTs to it from the browser; you can explain what the preflight request is and why it exists.

### 3. Glue exercise
Point the frontend at the backend: a page that submits a form via `fetch` to your Express API and renders the response — the full loop you'll use in every app from now on.

## Quiz topics
Promise states, `async`/`await` error handling (`try`/`catch`), what CORS actually is and where it's enforced, HTTP status code families, JSON parsing pitfalls.

## Exit criteria
Both projects merged; you can draw the request lifecycle (browser → preflight → request → response → render) from memory.
