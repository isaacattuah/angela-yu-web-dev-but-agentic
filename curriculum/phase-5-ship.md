# Phase 5 — Ship It

**Goal:** Deployment and contributor polish. You've shipped static sites (isaacattuah.com); now ship a server + database, and package the whole journey as portfolio evidence.

## Exercises

### 1. Deploy the Bug Tracker — branch `phase-5/deploy`
- Frontend to Vercel (or similar), API + PostgreSQL to Render/Railway/Fly free tier.
- Environment variables for secrets (nothing in git), production CORS config, a health-check route.
- **Definition of done:** a stranger can open the URL, register, and file an issue.

### 2. Portfolio pass — branch `phase-5/portfolio`
- Top-level README for this repo telling the 2018→now story with links to each project.
- Update isaacattuah.com to link the deployed bug tracker.

### 3. Optional: first real contribution
With testing + fetch + Git workflow in hand, pick a small real repo (HarnessAmp per [STUDY-GUIDE.md](../STUDY-GUIDE.md), or any project you use) and do the loop: run locally → find a small issue → branch → fix → regression test → PR.

## Quiz topics
Environment variables and secrets, what changes between dev and prod (CORS, HTTPS, connection strings), CI basics.

## Exit criteria
Live URL; course complete or intentionally closed out; PROGRESS.md marked done. 🎓
