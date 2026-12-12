# ticket-toolkit

A Claude Code plugin for the ticket service, built in the Day 2 lab of Building software with Claude.

- `/ticket-toolkit:new-filter <field>` adds an optional query filter to `GET /api/tickets`, with tests.
- `api-conventions` is a skill Claude loads on its own when it works on the API.
- `test-reviewer` is a read-only subagent that reviews API tests for missing cases.
- A PreToolUse hook blocks edits to the seed data in `src/data/` and to `.env`.

Load it for one session with `claude --plugin-dir ./ticket-toolkit`.
