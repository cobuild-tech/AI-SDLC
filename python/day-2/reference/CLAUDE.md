# Ticket service

A small FastAPI API for IT helpdesk tickets. Used in the Day 2 afternoon lab.

Every ticket has an `id`, a `title`, a `status` (`open`, `in_progress`, `closed`) and a `priority` (`low`, `medium`, `high`).

## Commands

- Run the tests: `pytest`
- Type check: `mypy`
- Run the API: `python -m src.server` (port 3000)

## Layout

- `src/routes`: HTTP routes. Keep them thin.
- `src/services`: collection logic lives here.
- `src/models`: shared types. Reuse them; don't repeat `Literal` values.
- `src/data`: in-memory seed data.

## Adding a query filter

Follow the `status` filter in `src/routes/tickets.py`: allowed values come from `src/models/ticket.py`, validation and the 400 happen in the route, filtering happens in `src/services/ticket_service.py`, and filters combine. Or run `/new-filter <field>`.

## Rules

- Validate request input at the route boundary.
- Return JSON errors as `{ "error": "..." }`.
- Add behaviour-focused API tests for every visible change.
- Run `pytest` and `mypy` before you say you're done.
- No new dependencies unless the task clearly needs one.
