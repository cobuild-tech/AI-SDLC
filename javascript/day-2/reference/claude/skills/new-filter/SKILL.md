---
description: Add an optional query filter to GET /api/tickets for one ticket field, following the existing status filter.
argument-hint: [field]
disable-model-invocation: true
---
Add an optional `$ARGUMENTS` query filter to `GET /api/tickets`.

Follow the existing `status` filter exactly:

1. Take the allowed values for `$ARGUMENTS` from `src/types/ticket.ts`. Don't repeat them anywhere else.
2. Validate the query value in `src/routes/tickets.ts`. Any other value returns HTTP 400 with `{"error": "..."}` that names the allowed values.
3. Filter in `src/services/ticketService.ts`. Filters combine: `?status=open&$ARGUMENTS=...` applies both.
4. Add API tests in `tests/tickets.test.ts`: each allowed value, an invalid value (400), `$ARGUMENTS` combined with `status`, and no filter (all tickets).
5. Run `npm test` and `npm run lint`, and show the results.

## Current route

!`cat src/routes/tickets.ts`

## Current service

!`cat src/services/ticketService.ts`
