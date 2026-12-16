---
description: Summarizes uncommitted changes and flags anything risky. Use when the user asks what changed, wants a commit message, or asks for a quick review before committing.
---
## Current changes
!`git diff HEAD --stat`

!`git diff HEAD`

## Instructions
1. Summarize the change in 2-3 bullets: what changed and why it matters.
2. List risks: missing tests, changed behaviour, touched seed data, secrets.
3. Suggest a one-line commit message in the imperative ("Add ...", "Fix ...").
Keep it short. Don't edit any files.
