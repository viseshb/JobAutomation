# Codex Memory

Last reviewed: 2026-04-07

## Candidate Snapshot

- Name: Visesh Bentula
- Location: Texas, USA
- Target roles: entry-level Software Engineer, AI/ML Engineer, Machine Learning Engineer, Backend Engineer, Full Stack Developer, Frontend Engineer
- No sponsorship required
- Comp target: $80K-$200K
- Core strengths: backend systems, ML systems, performance optimization, full-stack delivery

## Current Repo State

- Active working copy is the repo root, not the nested `career-ops/` reference copy.
- Root `cv.md` was missing; it has been restored from `career-ops/cv.md` so the pipeline has a canonical CV source again.
- `article-digest.md` is still absent.
- `data/pipeline.md` was missing; it has been created as an empty inbox.
- `data/scan-history.tsv` was missing; it has been seeded from `portals.yml` `applied_jobs` to strengthen exact-URL dedup.
- `reports/` now includes the legacy entries plus `034` through `043` from the 2026-04-07 Ashby batch.
- A bottom-up Ashby batch run on 2026-04-07 generated entries `034` through `043` for Firetiger, Lightfield, Thorin (8VC), PermitFlow, Magical, Continue, Confido, Sentra, Kernel, and Maybern.
- Each of those 10 roles now has a JD snapshot in `jds/`, a tailored HTML + PDF in `output/`, a report in `reports/`, and screenshots in `output/prefill/`.
- Submission state for that batch as of 2026-04-07:
  - `034 Firetiger` is marked `Applied`, but the user says it had already been applied before this session. Treat it as a duplicate-touch mistake and never touch it again.
  - `035 Lightfield`, `036 Thorin (8VC)`, `037 PermitFlow`, `038 Magical`, `039 Continue`, `040 Confido`, `041 Sentra`, and `042 Kernel` were successfully submitted via Ashby on 2026-04-07.
  - `043 Maybern` remains `Evaluated` only because the application asks for bachelor's-degree details that are not present in the repo.
- Those 10 URLs were also added to `data/scan-history.tsv` with `prefilled_manual_submit` to strengthen exact-URL dedup.
- Old tracker additions (`002` through `007`) have been archived under `batch/tracker-additions/merged/`.
- Root tracker utility scripts were synced to Windows-safe path handling and English status canonicals.
- `codex-submit-remaining.mjs` now handles Ashby combo/autocomplete fields, radio/value-select fields, canonical resume upload aliases, and broader success-page detection.
- Upstream update available when checked on 2026-04-07: `1.1.0 -> 1.2.0`. Not applied.

## Sources Of Truth

Read these before touching applications:

1. `CLAUDE.md`
2. `DATA_CONTRACT.md`
3. `config/profile.yml`
4. `modes/_profile.md`
5. `cv.md`
6. `data/applications.md`
7. `portals.yml`

For mode-specific work:

- Apply flow: `modes/apply.md`
- Scan flow: `modes/scan.md`
- Auto-pipeline: `modes/auto-pipeline.md`

## Duplicate Guardrails

- Never trust only one file. Cross-check `data/applications.md` and `portals.yml` `applied_jobs`.
- Use exact URL match first. If no URL match, compare normalized company plus normalized role.
- Treat these as the same role family when comparing:
  - `SWE` == `Software Engineer`
  - `Assoc` == `Associate`
  - `Univ Grad` == `University Grad`
  - `New Grad 2026` formatting variants are usually duplicates
  - Parenthetical variants like `(Remote)` or `(Backend)` are often the same listing family
- `data/scan-history.tsv` now contains seeded `skipped_dup` rows from `portals.yml` so scans can skip already-seen URLs immediately.
- `portals.yml` contains five companies recorded there but not yet represented in `data/applications.md`: Supabase, Parafin, DoorDash, Reddit, and Forage. Treat them as already touched until reconciled.
- There are many company-level role alias mismatches between tracker and portal memory, for example `SWE New Grad` vs `Software Engineer, New Grad`. Do not assume these are new jobs.
- `dedup-tracker.mjs` is safe to inspect, but still review its suggestions manually. In dry-run it tried to collapse the two different Loop new-grad roles into one record.

## Application Snapshot

- Tracker rows: 42
- Status counts:
  - `Applied`: 26
  - `Evaluated`: 6
  - `Discarded`: 5
  - `Skip`: 5

Applied companies currently in the tracker:

- Mechanize Inc
- Perpay
- Replit
- Benchling
- Scale AI
- Ramp
- Whatnot
- AppLovin
- Quora/Poe
- Loop
- Netic
- Meshy
- Plaid
- SpruceID
- WeRide.ai
- WHOOP
- Metabase
- Firetiger
- Lightfield
- Thorin (8VC)
- PermitFlow
- Magical
- Continue
- Confido
- Sentra
- Kernel

## Follow-Up Queue

These are the non-final entries that likely need manual attention before any duplicate-safe next step:

1. Databricks `Software Engineer - GenAI Inference` is evaluated only and was marked as a poor fit.
2. SmithRx `SWE New Grad` is evaluated only and flagged as a maybe.
3. Databricks `SWE New Grad 2026` needs manual submit and a 30-day cooldown check.
4. Color `New Grad SWE` hit a form validation issue and needs a manual retry decision.
5. JPMorganChase `Emerging Talent SWE` is manual only because of the Oracle HCM flow.
6. `Maybern` (`#43`) is still pending because the form requires bachelor's-degree / school details that are not confirmed in the repo. Do not guess those values.
7. `Firetiger` (`#34`) must never be retried. The user says it was already applied before this session, and it was touched again during debugging.

## Known Operational Wrinkles

- The repo docs say `data/applications.md` is canonical, and that is what this working copy uses.
- `modes/scan.md` expects both `data/pipeline.md` and `data/scan-history.tsv`; both now exist.
- If adding new tracker rows, prefer the intended pipeline: write TSV additions and merge, rather than hand-editing new rows into `data/applications.md`.
