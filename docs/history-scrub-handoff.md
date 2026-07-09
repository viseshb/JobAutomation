# History Scrub Handoff

This PR is a handoff note for replacing `master` with the scrubbed-history branch:

`codex/history-scrub-20260709`

GitHub cannot open a normal PR directly from that branch because a true history rewrite has no common ancestor with the current `master` branch.

## Scrubbed Branch

- Branch: `codex/history-scrub-20260709`
- Scrubbed head: `ed2686b0f8783ab7ff398d91a1ea2520c92264de`
- Previous `master` head at scrub time: `2193bc29742392fca449c0e9f9372c734130c083`

## Verification Summary

The scrubbed branch was checked locally before push:

- Historical user-layer files were removed from reachable Git objects.
- Historical personal attribution strings and prior upstream personal traces were removed from reachable Git objects.
- Commit author and committer metadata were rewritten to a generic maintainer identity.
- The final file tree matches the current `master` tree; only reachable history changed.

Expected repository namespace references remain where required by package/module URLs.

## Admin Action Required

Do not merge this PR as the history scrub.

To complete the scrub, replace `master` with `codex/history-scrub-20260709` using the repository admin controls or a guarded force update after temporarily allowing force pushes.

After the replacement, verify `master` points to:

`ed2686b0f8783ab7ff398d91a1ea2520c92264de`
