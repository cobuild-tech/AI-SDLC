"""Summarize .claude/tool-calls.log: how many calls of each tool, and what happened before the first edit.

Run it from the day-1 folder:  python scripts/trace_summary.py
"""

from collections import Counter
from pathlib import Path

EDIT_TOOLS = {"Edit", "Write", "MultiEdit", "NotebookEdit"}

log = Path(__file__).resolve().parent.parent / ".claude" / "tool-calls.log"
if not log.exists():
    raise SystemExit("No trace yet. Start Claude Code in this folder and give it a task first.")

calls = [line.split(None, 2) for line in log.read_text(encoding="utf-8").splitlines() if line.strip()]
tools = [parts[1] for parts in calls if len(parts) > 1]
counts = Counter(tools)

print(f"{len(tools)} tool calls\n")
for tool, n in counts.most_common():
    print(f"  {tool:<14} {n:>3}  {'#' * n}")

first_edit = next((i for i, t in enumerate(tools) if t in EDIT_TOOLS), None)
print()
if first_edit is None:
    print("No edits yet.")
else:
    print(f"Calls before the first edit: {first_edit}")

commands = [parts[2] for parts in calls if len(parts) > 2 and parts[1] == "Bash"]
if commands:
    print("\nCommands it ran:")
    for c in commands:
        print(f"  $ {c}")
