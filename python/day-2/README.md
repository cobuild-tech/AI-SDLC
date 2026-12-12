# Ticket service (Day 2 lab, Python)

A small FastAPI API for IT helpdesk tickets. Start with [`PARTICIPANT-GUIDE.md`](PARTICIPANT-GUIDE.md).

## Setup

Needs Python 3.11 or later.

```bash
python3 -m venv .venv          # Windows: py -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
pytest
mypy
```

## Run the API

```bash
python -m src.server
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
| `.claude/hooks/log_tool_call.py` | The hook. It writes to `.claude/tool-calls.log`. |
| `scripts/trace_summary.py` | Summarizes the trace log. |
