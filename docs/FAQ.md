# Frequently Asked Questions

## 1. What is supported in this fork?

JobAutomation is English-only and Codex-first. Use interactive Codex or `codex exec` to run the workflows in `modes/`.

## 2. What is the difference between `scan` and `scan:full`?

`npm run scan` reads the companies configured in `portals.yml` and uses structured sources such as Greenhouse, Ashby, Lever, and local parsers. `npm run scan:full` searches broader public ATS directories for matching roles beyond your curated company list.

## 3. How do I avoid wasting time or tokens during batch work?

Use `--limit <N>` for small batches, review output quality, then scale up. If a batch run is interrupted, resume instead of restarting from scratch.

## 4. Does JobAutomation submit applications automatically?

No. It can draft, prepare, and help fill forms, but final submission should stay under explicit human review.
