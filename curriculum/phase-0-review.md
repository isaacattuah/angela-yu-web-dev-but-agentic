# Phase 0 — Review by Modernizing

**Goal:** Shake off the rust on JavaScript fundamentals by translating your own old code into modern idiom, and rebuild the habit of documenting what you build. No new lectures needed for this phase.

## Why this first

Your JS projects (2019–2025) are written in `var`-and-callbacks style. Everything you'll read from here on — Angela Yu's React section, any real codebase — is modern syntax. Translating code you already understand is the fastest way to internalize `const`/`let`, arrow functions, modules, and array/object methods.

## Exercises

### 1. Modernize Drum Kit (`Drum Kit/`)
On branch `phase-0/drum-kit-modern`:
- Replace every `var` with `const` or `let` (decide which, and be able to say why).
- Convert function declarations used as callbacks to arrow functions.
- Replace the `switch` statement with a `Map` or plain object lookup.
- Split the code into ES modules (`import`/`export`) and load with `<script type="module">`.
- **Definition of done:** behaves identically in the browser; zero `var`; you can explain every change out loud.

### 2. Modernize DiceGame (`DiceGame/`)
On branch `phase-0/dicegame-modern`:
- Same modernization pass.
- Additionally: extract the winner logic into a pure function `decideWinner(d1, d2)` in its own module. (This sets up Phase 3 testing.)
- **Definition of done:** game works; `decideWinner` has no DOM access.

### 3. README review exercise
On branch `phase-0/readmes`:
- Write a `README.md` for Drum Kit, DiceGame, and Simon Game: what it does, how to run it, what course concepts it demonstrates, one thing you'd do differently today.
- Your agent reviews each for technical accuracy — writing them is the recall exercise.
- **Definition of done:** three READMEs merged; you didn't need to peek at the code more than twice per README.

## Quiz topics for this phase
`var` vs `let` vs `const` (scoping + reassignment), arrow functions vs `function` (`this` binding), array methods (`forEach`/`map`/`filter`), ES modules vs CommonJS, event listeners.

## Exit criteria
All three branches merged; `/quiz javascript-fundamentals` passed without major weak spots.
