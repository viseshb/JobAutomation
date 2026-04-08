# Codex Workspace

This folder is the Codex handoff for the active `Jobs_Ops` working copy.

## Startup Order

1. Read `CLAUDE.md` for the repo's operating model and ethical rules.
2. Read `DATA_CONTRACT.md` before changing anything user-specific.
3. Read `.codex/memory.md` for the current project state, duplicate guardrails, and known issues.
4. Read `config/profile.yml`, `modes/_profile.md`, `data/applications.md`, and `portals.yml` before scanning or applying.
5. Run `node update-system.mjs check` at session start and surface the result to the user if an update is available.

## What This Folder Is For

- Keep Codex-specific memory close to the repo without touching upstream system files.
- Capture the current duplicate-prevention workflow so future Codex sessions can continue safely.
- Record repo-specific wrinkles that are easy to miss on a cold start.

## Hard Rules

- Never auto-submit an application. Stop before the final submit click.
- Before evaluating or applying, check both `data/applications.md` and `portals.yml` `applied_jobs`.
- Treat semantically equivalent roles as duplicates even if one source says `SWE` and the other says `Software Engineer`.
- Prefer user-layer files for anything personal: `cv.md`, `config/profile.yml`, `modes/_profile.md`, `portals.yml`, `data/*`, `reports/*`, `output/*`.
