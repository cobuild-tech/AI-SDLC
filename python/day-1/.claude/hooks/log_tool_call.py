"""Write one line to .claude/tool-calls.log for every tool call Claude Code asks to make.

Claude Code runs this as a PreToolUse hook (see .claude/settings.json). It only
records the call. It never blocks or changes it, and it never prints anything.
"""

import json
import os
import sys
from datetime import datetime
from pathlib import Path

KEYS = ("file_path", "notebook_path", "command", "pattern", "path", "url", "query", "description", "prompt")


def summarize(tool_input: dict, root: str) -> str:
    for key in KEYS:
        value = tool_input.get(key)
        if isinstance(value, str) and value:
            if value.startswith(root + os.sep):
                value = os.path.relpath(value, root)
            return " ".join(value.split())[:100]
    return json.dumps(tool_input)[:100]


def main() -> None:
    event = json.load(sys.stdin)
    tool = event.get("tool_name", "?")
    tool_input = event.get("tool_input") or {}
    root = os.environ.get("CLAUDE_PROJECT_DIR") or event.get("cwd") or "."
    detail = summarize(tool_input if isinstance(tool_input, dict) else {}, root)

    log = Path(root) / ".claude" / "tool-calls.log"
    log.parent.mkdir(exist_ok=True)
    with log.open("a", encoding="utf-8") as f:
        f.write(f"{datetime.now():%H:%M:%S}  {tool:<14} {detail}\n")


if __name__ == "__main__":
    try:
        main()
    except Exception:
        pass
    sys.exit(0)
