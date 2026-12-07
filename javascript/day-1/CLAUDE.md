# Ticket service

A small Express and TypeScript API for IT helpdesk tickets. Used in the Day 1 afternoon lab.

## Commands

- Run the tests: `npm test`
- Type check: `npm run lint`
- Run the API: `npm run dev` (port 3000)

## Layout

- `src/routes`: HTTP routes. Keep them thin.
- `src/services`: collection logic lives here.
- `src/types`: shared types. Reuse `TicketStatus`; don't repeat the string union.
- `src/data`: in-memory seed data.

## Rules

- Validate request input at the route boundary.
- Return JSON errors as `{ "error": "..." }`.
- Add behaviour-focused API tests for every visible change.
- Run `npm test` and `npm run lint` before you say you're done.
- No new dependencies unless the task clearly needs one.
