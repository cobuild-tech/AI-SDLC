---
description: API conventions for the ticket service. Use when adding or changing an endpoint, a query parameter, an error response or an API test.
user-invocable: false
---
# Ticket service API conventions
- Routes are thin: validate input, call a service, return JSON.
- Query filters are optional. No filter means all tickets.
- Invalid input returns 400 with {"error": "..."} that names the allowed values.
- List responses are wrapped: {"tickets": [...]}. Never return a bare list.
- Every visible change gets an API test through the test client.
