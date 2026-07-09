# JobAutomation

Codex-first job search automation for tracking roles, evaluating fit, preparing applications, generating tailored resumes, and keeping the application pipeline clean.

## What It Does

- Evaluates job descriptions against your CV and target profile.
- Generates tailored resume/CV output with local templates.
- Scans configured job portals and keeps a deduplicated pipeline.
- Tracks application status, reports, follow-ups, and interview prep.
- Supports batch processing while keeping human review in the loop.
- Provides a Go dashboard for browsing and updating the pipeline.

JobAutomation is intentionally English-only and Codex-first in this fork. Optional non-Codex wrappers and translation packs are not part of the supported setup.

## Quick Start

```bash
npm install
npm run doctor
npm run verify
```

Then run Codex in this repo with `codex` and ask it to use the mode you need. Slash commands are not guaranteed in Codex, so plain language prompts are the supported fallback; see [docs/CODEX.md](docs/CODEX.md) for the full Codex guide.

```text
Run JobAutomation scan mode
Run JobAutomation pipeline mode
Run JobAutomation pdf mode for this role
Evaluate this job description with JobAutomation
```

For one-shot workers, use `codex exec`:

```bash
codex exec "Run career-ops scan mode in this repo."
```

## Main Files

| Path | Purpose |
| --- | --- |
| `cv.md` | Your source CV in Markdown |
| `config/profile.yml` | Personal targeting, preferences, and compensation settings |
| `portals.yml` | Job portal/company scanner configuration |
| `data/applications.md` | Application tracker |
| `reports/` | Generated evaluation reports |
| `output/` | Generated PDFs and application assets |
| `modes/` | Codex workflows and evaluation prompts |
| `templates/` | Resume/CV rendering templates |
| `dashboard/` | Terminal dashboard |

## Safety Model

This is a decision-support tool. It should help you evaluate, draft, and organize applications, but it should not auto-submit applications without explicit human review.

Personal files such as `config/profile.yml`, `data/applications.md`, `reports/`, `output/`, and local job documents are ignored by default unless you intentionally track them.

## Useful Commands

```bash
npm run doctor
npm run verify
npm run scan
npm run tracker
npm run pdf
npm run build:dashboard
```

## Repository

- GitHub: https://github.com/viseshb/JobAutomation
- Author: Visesh Bentula
- Portfolio: https://viseshb.github.io/My-Portfolio/
- LinkedIn: https://www.linkedin.com/in/viseshb/

## License

MIT. See `LICENSE`.
