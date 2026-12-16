---
description: Adds one focused test for a behaviour of the ticket API, test-first.
argument-hint: "[behaviour to test]"
disable-model-invocation: true
---
Add a test for: $ARGUMENTS

## Existing tests
!`cat tests/test_tickets.py`

## Steps
1. Write ONE test for this behaviour in tests/test_tickets.py. Name it after the behaviour.
2. Call the API through the test client. Check the status code and the body.
3. Run `pytest -q`. If the behaviour already works, say so and stop.
4. If it fails, show the failure and propose the smallest fix. Wait for my OK before changing src/.
