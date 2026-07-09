---
name: jobautomation
description: Codex-first job search automation: evaluate roles, generate tailored CVs, scan portals, track applications, and prepare interviews.
arguments: mode
user_invocable: true
user-invocable: true
argument-hint: "[scan | deep | pdf | latex | cover | email | add | evaluate | apply | batch | tracker | agent-inbox | pipeline | training | project | interview-prep | interview | patterns | offer-prep | titles | followup | update]"
license: MIT
---

# JobAutomation Router

JobAutomation is a Codex-first job search command center. Use this router when the user asks for a JobAutomation workflow by name, pastes a job description, or wants help with scanning, evaluating, tracking, applying, interview prep, follow-ups, or tailored resume generation.

## Invocation

Interactive Codex sessions should run from the repository root with `codex`. Slash commands are not required; natural-language prompts are the supported interface, and if `/career-ops` is unavailable, ask Codex to run the mode in plain language. For one-shot workers, use `codex exec "prompt"`.

Examples:

```text
Run JobAutomation scan mode.
Run JobAutomation pipeline mode for data/pipeline.md.
Run JobAutomation pdf mode for the latest evaluated role.
Evaluate this job description with JobAutomation.
Run JobAutomation tracker mode and summarize current statuses.
```

## Routing

- `scan`: read `modes/scan.md`
- `pipeline` or a queue of URLs: read `modes/pipeline.md`
- A pasted job URL/JD or `evaluate`: read `modes/auto-pipeline.md`
- `pdf`: read `modes/pdf.md`
- `latex`: read `modes/latex.md`
- `cover`: read `modes/cover.md`
- `email`: read `modes/email.md`
- `apply`: read `modes/apply.md`
- `batch`: read `modes/batch.md`
- `tracker`: read `modes/tracker.md`
- `add`: read `modes/add.md`
- `deep`: read `modes/deep.md`
- `training`: read `modes/training.md`
- `project`: read `modes/project.md`
- `interview-prep`: read `modes/interview-prep.md`
- `interview`, `interview/plan`, `interview/practice`, or `interview/debrief`: read `modes/interview.md`
- `patterns`: read `modes/patterns.md`
- `offer-prep`: read `modes/offer-prep.md`
- `titles`: read `modes/titles.md`
- `followup`: read `modes/followup.md`
- `agent-inbox`: read `modes/agent-inbox.md`
- `update`: read `modes/update.md`

Always read `AGENTS.md`, `DATA_CONTRACT.md`, and the selected mode before acting. User-owned data stays in the user layer; system prompts and scripts stay in the system layer.

## Guardrails

- Do not auto-submit job applications without explicit user approval.
- Do not invent resume claims. Use `cv.md`, `config/profile.yml`, `modes/_profile.md`, and user-provided context as source of truth.
- Keep this fork English-only and Codex-only unless the maintainer explicitly changes that scope.
