---
name: wrapup
description: Session closer — update PROGRESS.md, have Isaac write the commit message and PR description, then commit and merge. Use at the end of a study session or when Isaac says "let's wrap up" / "done for today".
---

# Wrapup — close a learning session

1. Run `git status` and `git diff` to see what this session produced.
2. **Isaac writes the commit message** — ask for it, then review it like a senior dev would (imperative subject ≤50 chars, body says why): suggest improvements but let him decide. Then stage and commit with his message on the exercise branch.
3. If the exercise's definition of done (per the phase brief) is met: **Isaac writes a short PR description** (what/why/how tested — even though the "PR" is just a merge to `main`). Review it, then merge the branch into `main` with `--no-ff` so the branch history reads like a PR. If not done, leave the branch open.
4. Update `PROGRESS.md`:
   - "Last session" and "Next up" lines in the Status header
   - a new Session log row (date, branch, one-line summary)
   - tick any completed exercise/phase checkboxes
5. Commit the PROGRESS.md update on `main` (this one you write).
6. Close with a 3-sentence recap: what he learned, what's next, one thing to think about before next session.
