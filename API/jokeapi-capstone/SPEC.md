# SPEC: JokeAPI Capstone — "A Joke For You"

## Summary

Angela Yu's Node/Express/EJS/Axios capstone asks for a site that "gives the user a joke based on their name." [JokeAPI](https://v2.jokeapi.dev/) has no concept of jokes-by-name — it's a random joke API with category and safe-mode filters — so the realistic interpretation is: the user submits their name in a form, the server fetches a random joke from JokeAPI, and the response page greets the user by name alongside the joke. This is a deliberate reinterpretation of the brief, not a missed requirement, and should be documented as such in the app (e.g. in the README).

## User stories

1. As a visitor, I want a simple form asking for my name, so that I can personalize the joke I'm about to get.
2. As a visitor, I want to submit the form and see a joke addressed to me (e.g. "Hey Isaac, here's one for you: ...") without leaving the site's look and feel, so the experience feels cohesive rather than like a raw API dump.
3. As a visitor, I want a clear, friendly message if I submit the form without typing a name, so I know why nothing happened instead of seeing a broken page or a server error.
4. As a visitor, I want to see a readable joke regardless of whether JokeAPI returns a single-part joke or a two-part setup/delivery joke, so the format of the joke never looks broken or cut off.
5. As a visitor, I want a friendly error page (not a stack trace) if JokeAPI is down or unreachable, so I understand the joke couldn't be fetched right now.
6. As a returning visitor, I want an easy way to get another joke (with the same name) without retyping my name every time, so requesting a new joke feels quick.
7. As a future contributor (or the learner's future self), I want a README that explains what the app does, how the name → joke behavior was interpreted, and how to run it locally, so anyone picking up the repo understands the project without reading all the code.

## Acceptance criteria

### Setup & structure
- [ ] Running `npm install` then starting the server (e.g. `nodemon index.js` or `node index.js`) launches a working local site on a documented port.
- [ ] The project has a clear separation of concerns visible in its directory layout: server/route logic, EJS views, and static assets (CSS) are not all dumped in one file.
- [ ] `.gitignore` excludes `node_modules`.

### Core flow: form → joke
- [ ] The home page displays a single form with a name input and a submit control; no name is pre-filled.
- [ ] Submitting the form with a non-empty name triggers a server-side request to JokeAPI and results in a new page (or updated view) showing a joke.
- [ ] The result page includes the submitted name in a personalized greeting alongside the joke text (e.g. "Hey Isaac, here's one for you: ...").
- [ ] Refreshing the result page or submitting the form again with the same name produces a different joke (confirming each submission is a fresh API call, not a cached response).
- [ ] The result page offers a way to go back and get another joke without hand-editing the URL.

### Joke response shape handling
- [ ] When JokeAPI returns a single-part joke (`type: "single"`), the full joke text is displayed as one readable block.
- [ ] When JokeAPI returns a two-part joke (`type: "twopart"`), both the setup and the delivery are displayed, clearly distinguishable from each other (e.g. setup and punchline on separate lines), not concatenated with no separation.
- [ ] The request to JokeAPI uses safe-mode (or an equivalent blacklist-flag configuration) so that no NSFW, racist, sexist, religious, political, or explicit-language jokes are ever displayed — verified by inspecting the outgoing request configuration.

### Input validation
- [ ] Submitting the form with an empty name field shows an inline validation message on the same page (no navigation to a broken result page, no unhandled joke fetch).
- [ ] Submitting the form with a name consisting only of whitespace is treated the same as an empty name.
- [ ] Submitting a name containing HTML-special characters (e.g. `<`, `>`, `&`) is displayed back to the user as plain text, not interpreted as markup.

### Error handling
- [ ] If the JokeAPI request fails (simulate by disconnecting from the network or pointing at a bad URL temporarily), the user sees a friendly error message on the page — not a stack trace, not a blank screen, not the raw Express default error HTML.
- [ ] If JokeAPI returns an HTTP error status or its own `error: true` payload, the app detects this and shows a friendly error message distinct from the network-failure case (console output may differ, but the user-facing message should make sense for "the joke service says something went wrong").
- [ ] Every error path logs a descriptive message to the server console (e.g. including the failed request's cause), so a developer running the server locally can diagnose issues without adding debug statements.
- [ ] An error on one request does not crash the server process; the server remains able to handle subsequent requests.

### Documentation
- [ ] The code includes comments only where logic is non-obvious (e.g. why safe-mode flags are set, how the two joke shapes are distinguished) — not line-by-line narration of self-explanatory code.
- [ ] A README.md at the project root explains: what the app does, the name-vs-joke design decision (and why), how to install dependencies, and how to start the server locally.

## Out of scope

- User accounts, saved/favorited jokes, or any persistence (database, file storage) across sessions.
- Letting the user choose a joke category or toggle safe-mode themselves — category/safe-mode is a fixed server-side configuration for this build.
- Client-side JavaScript framework or SPA behavior — server-rendered EJS pages with standard form submissions are sufficient.
- Automated tests.
- Deployment to a live host — local `npm start`/`nodemon` is the definition of done; deployment is a separate exercise.

## Stretch goals

- Let the visitor pick a joke category (e.g. Programming, Pun, Misc) from a dropdown on the form, and pass it through to the JokeAPI request.
- Style the result page so the joke "reveals" the punchline on a click/button rather than showing setup and delivery simultaneously (two-part jokes only).
