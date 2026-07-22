# A Joke For You

A capstone project from Angela Yu's Complete Web Development Bootcamp: an Express/Axios/EJS app that fetches a random joke from [JokeAPI](https://v2.jokeapi.dev/) and presents it to the user by name.

## Design decision: "a joke based on their name"

The original brief asks for a site that "gives the user a joke based on their name." JokeAPI has no concept of jokes-by-name — it's a random joke API with category and safe-mode filters, not a personalization API. The interpretation built here: the user submits their name in a form, the server fetches a random (safe-mode) joke from JokeAPI, and the result page greets them by name alongside it (e.g. "Hey Isaac, here's one for you: ..."). This is a deliberate reinterpretation of the brief, not a missed requirement — see `SPEC.md` for the full reasoning.

## How it works

- `GET /` — renders the home page with a name-input form.
- `POST /joke` — validates the submitted name (rejecting empty/whitespace-only input), calls JokeAPI with `safe-mode` enabled (filtering out nsfw/racist/sexist/religious/political/explicit content), and renders the result. Handles both JokeAPI's response shapes: `"single"` jokes (one `joke` field) and `"twopart"` jokes (`setup` + `delivery`).
- Network failures and JokeAPI's own `error: true` payloads both render a friendly error page instead of crashing or showing a stack trace.

## Running it locally

```
npm install
npm run dev
```

Then open `http://localhost:3000`. (`npm run dev` uses `nodemon` to auto-restart on file changes; `npm start` runs it once without that.)

## Stack

Node.js, Express, Axios, EJS.
