---
paths:
  - "src/routes/**"
---
# API route rules
- Routes stay thin: parse the request, call the service, return the result.
- Business logic lives in src/services/, never in a route.
- Validate every query parameter. On a bad value, raise an HTTP 400 with {"error": "..."}.
- Unknown filters are a 400, not an empty list.
