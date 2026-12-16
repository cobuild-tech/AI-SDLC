---
paths:
  - "tests/**"
---
# Testing rules
- One behaviour per test. Name the test after the behaviour.
- Call the API through the test client. Check the status code and the body.
- Compare whole lists of ids, not just lengths.
- Run `pytest -q` after every change.
