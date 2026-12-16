---
description: Explains how an API endpoint works end to end, from route to service to data. Use when someone asks how an endpoint works, where a filter is handled, or where to make a change.
argument-hint: "[method and path, e.g. GET /api/tickets]"
---
Explain: $ARGUMENTS

Trace the request through these files, in order:
- Route: src/routes/tickets.py
- Service: src/services/ticket_service.py
- Data: src/data/tickets.py

## Output
1. A one-line summary of what the endpoint does.
2. The path as a chain: route function -> service function -> data, with file:line for each.
3. Query parameters it accepts, and what happens with a bad value.
4. Where you would make a change to add a new filter.
Read only. Don't edit files or run commands other than reading.
