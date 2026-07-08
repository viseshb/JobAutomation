# Contributing to JobAutomation

Thanks for your interest in contributing.

JobAutomation is maintained as a Codex-first, English-only job search automation system. Contributions should keep that scope clear and avoid adding unsupported CLI wrappers, translations, or hidden auto-submit behavior.

## Pull Requests

- Open an issue or discussion before large changes.
- Keep changes focused and easy to review.
- Include a clear explanation of what changed and why.
- Run the relevant checks before opening a PR.
- Do not commit personal data, resumes, tracker rows, generated reports, secrets, or application artifacts.

## Development

```bash
npm install
npm run doctor
npm run verify
node validate-system-paths-coverage.mjs
```

Dashboard changes should also be checked with:

```bash
cd dashboard
go test ./...
go build .
```

## Not Accepted

- Auto-submitting applications without human review.
- Scrapers that violate third-party platform terms.
- Secret material, API keys, tokens, personal application data, or real candidate documents.
- Non-Codex wrappers unless the project scope changes.

## Links

- Issues: https://github.com/viseshb/JobAutomation/issues
- Maintainer: JobAutomation Maintainer
