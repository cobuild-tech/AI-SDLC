---
description: Add an optional query filter to GET /api/tickets for one ticket field, following the existing status filter.
argument-hint: [field]
disable-model-invocation: true
---
Add an optional `$ARGUMENTS` query filter to `GET /api/tickets`.

Follow the existing `status` filter exactly:

1. Take the allowed values for `$ARGUMENTS` from `src/models/ticket.py`. Don't repeat them anywhere else.
2. Validate the query value in `src/routes/tickets.py`. Any other value returns HTTP 400 with `{"error": "..."}` that names the allowed values.
3. Filter in `src/services/ticket_service.py`. Filters combine: `?status=open&$ARGUMENTS=...` applies both.
4. Add API tests in `tests/test_tickets.py`: each allowed value, an invalid value (400), `$ARGUMENTS` combined with `status`, and no filter (all tickets).
5. Run `pytest` and `mypy`, and show the results.

## Current route

!`cat src/routes/tickets.py`

## Current service

!`cat src/services/ticket_service.py`
