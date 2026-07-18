# Phase 4 — Databases & Auth

**Goal:** Persistence and identity — the last two course pillars. The bug tracker's in-memory array becomes PostgreSQL, and it gets real login.

## Course alignment
Angela Yu's PostgreSQL section, then the Authentication section (sessions, bcrypt, passport, OAuth).

## Exercises

### 1. PostgreSQL backend for the Bug Tracker — branch `phase-4/postgres`
- Design the `issues` table (and later `users`); write the CRUD queries.
- Replace the in-memory array in your API with real queries; add validation and proper error responses.
- **Definition of done:** restart the server, data survives; bad input gets a 400 with a useful message, not a crash.

### 2. Auth on the Bug Tracker — branch `phase-4/auth`
- Registration + login with hashed passwords (bcrypt), session-based auth, protected routes (must be logged in to create/edit), and per-user issue ownership.
- Revisit `Node/Secrets Website` first and note everything wrong with the password-middleware approach — that contrast is the lesson.
- **Definition of done:** logged-out users can view but not mutate; passwords never stored or logged in plain text; you can explain session cookie flow end to end.

### 3. Stretch: GitHub OAuth login
Course covers OAuth; wiring "Sign in with GitHub" into the tracker mirrors what real apps do.

## Quiz topics
SQL joins vs separate queries, SQL injection and parameterized queries, hashing vs encryption, sessions vs tokens, what a protected route checks.

## Exit criteria
Full-stack bug tracker: React frontend → Express API → PostgreSQL, with working login. Phase 3 test suites still green after the migration.
