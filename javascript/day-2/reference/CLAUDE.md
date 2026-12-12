# Ticket service

A small Express and TypeScript API for IT helpdesk tickets. Used in the Day 2 afternoon lab.

Every ticket has an `id`, a `title`, a `status` (`open`, `in_progress`, `closed`) and a `priority` (`low`, `medium`, `high`).

## Commands

- Run the tests: `npm test`
- Type check: `npm run lint`
- Run the API: `npm run dev` (port 3000)

## Layout

- `src/routes`: HTTP routes. Keep them thin.
- `src/services`: collection logic lives here.
- `src/types`: shared types. Reuse them; don't repeat string unions.
- `src/data`: in-memory seed data.

## Adding a query filter

Follow the `status` filter in `src/routes/tickets.ts`: allowed values come from `src/types/ticket.ts`, validation and the 400 happen in the route, filtering happens in `src/services/ticketService.ts`, and filters combine. Or run `/new-filter <field>`.

## Rules

- Validate request input at the route boundary.
- Return JSON errors as `{ "error": "..." }`.
- Add behaviour-focused API tests for every visible change.
- Run `npm test` and `npm run lint` before you say you're done.
- No new dependencies unless the task clearly needs one.
