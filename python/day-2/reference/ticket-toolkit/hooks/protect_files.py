"""Block edits to files that must not change in this lab: the seed data and .env.

Claude Code runs this as a PreToolUse hook on Edit, Write and MultiEdit.
Exit 0 lets the call through. Exit 2 blocks it, and what we print to stderr
goes back to Claude so it can change its approach.
"""

import json
import os
import sys

PROTECTED_DIRS = ("src/data/",)
PROTECTED_FILES = (".env",)
EDIT_TOOLS = {"Edit", "Write", "MultiEdit"}


def main() -> int:
    try:
        event = json.load(sys.stdin)
    except json.JSONDecodeError:
        print("Blocked: the hook couldn't read its input.", file=sys.stderr)
        return 2

    if event.get("tool_name") not in EDIT_TOOLS:
        return 0

    path = (event.get("tool_input") or {}).get("file_path") or ""
    root = os.environ.get("CLAUDE_PROJECT_DIR") or event.get("cwd") or ""
    if root and os.path.isabs(path):
        path = os.path.relpath(path, root)
    path = path.replace("\\", "/")

    if path.startswith(PROTECTED_DIRS) or path in PROTECTED_FILES:
        print(
            f"Blocked: {path} is protected. The seed data in src/data/ and .env are read-only in this lab. "
            "Change the services or the tests instead.",
            file=sys.stderr,
        )
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
