# Ticket service (Day 2 lab, JavaScript)

A small Express and TypeScript API for IT helpdesk tickets. Start with [`PARTICIPANT-GUIDE.md`](PARTICIPANT-GUIDE.md).

## Setup

Needs Node.js 20 or later and npm 10 or later.

```bash
npm install
npm test
npm run lint
```

## Run the API

```bash
npm run dev
```

It listens on `http://localhost:3000`.

| Endpoint | What it does |
|---|---|
| `GET /health` | Health check |
| `GET /api/tickets` | Every ticket in the in-memory store |
| `GET /api/tickets?status=open` | Tickets with that status (`open`, `in_progress`, `closed`) |

## What's here for Claude Code

You add more of these in the lab. Finished versions are in [`reference/`](reference/).

| File | What it does |
|---|---|
| `CLAUDE.md` | Project rules. Claude Code loads it at the start of every session. |
| `.claude/settings.json` | Turns on a PreToolUse hook that records every tool call. |
| `.claude/hooks/log-tool-call.mjs` | The hook. It writes to `.claude/tool-calls.log`. |
| `scripts/trace-summary.mjs` | Summarizes the trace log (`npm run trace`). |
