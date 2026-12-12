# Day 1 afternoon: meet the agent (Python)

**Hands-on · 14:00 to 16:00 · groups of 4 to 5**

This morning you saw how a coding agent works: a model, a harness, and a loop of tool calls. This afternoon you watch that loop for real, on a small ticket API.

| Time | What |
|---|---|
| 14:00 | Kick-off |
| 14:10 | Exercise 0: Set up (10 min) |
| 14:20 | Exercise 1: Watch the loop (15 min) |
| 14:35 | Exercise 2: What Claude sees (10 min) |
| 14:45 | Exercise 3: Plan, then build (25 min) |
| 15:10 | Exercise 4: Read your trace (10 min) |
| 15:20 | Stretch goals, if you have time |
| 15:30 | Share-out |

**In your group:** one person drives, the others watch the screen and fill in [`TRACE-SHEET.md`](TRACE-SHEET.md). Swap the driver after each exercise.

---

## Exercise 0: Set up (10 min)

1. Open the `AI-SDLC/python/day-1` folder in VS Code (**File → Open Folder**). If VS Code asks whether to open the Git repository in a parent folder, click **Yes**.
2. Open a terminal (**Terminal → New Terminal**) and run:

   ```bash
   python3 -m venv .venv          # Windows: py -m venv .venv
   source .venv/bin/activate      # Windows: .venv\Scripts\activate
   pip install -r requirements-dev.txt
   pytest
   ```

   You should see **2 passed**.
3. Start Claude Code **in this folder**, from this terminal:

   ```bash
   claude
   ```

   If it asks whether you trust this folder, say yes. Start it from the terminal where `.venv` is active: the trace hook runs `python`, and so do the tests.
4. Type `/hooks`. You should see one **PreToolUse** hook. It writes every tool call Claude makes to `.claude/tool-calls.log`. That log is your trace for today. Press `Esc` to close.

**Done when** the tests pass and Claude Code is running in `AI-SDLC/python/day-1`.

---

## Exercise 1: Watch the loop (15 min)

Ask a question. Change nothing yet.

```text
What does this project do? Walk me through what happens when someone calls GET /api/tickets, file by file.
```

While it works:

- Watch the tool calls scroll past: `Read`, `Glob`, `Grep` and others.
- When it finishes, press `Ctrl+O` to open the transcript viewer. You see every tool call, what went in and what came back. Press `Esc` to close it.
- In a second terminal, run `tail -f .claude/tool-calls.log` (Windows PowerShell: `Get-Content .claude\tool-calls.log -Wait`) and keep it open for the rest of the lab.

**On your trace sheet:** list the first 5 tool calls and why you think Claude made each one.

**Talk about it:** nobody told it which files to open. How did it decide?

---

## Exercise 2: What Claude sees (10 min)

1. Type `/context`. The grid shows what's in the context window right now: the system prompt, the tools, your `CLAUDE.md` and the conversation.
2. Open `CLAUDE.md` in VS Code. It's loaded at the start of every session, before you type anything.
3. Ask:

   ```text
   Without reading any files, what are the rules for working in this repo?
   ```

   It can answer, because `CLAUDE.md` is already in its context. Check the trace: did it make any tool calls?

**On your trace sheet:** write down how much of the context window is used, and what takes up the most space.

---

## Exercise 3: Plan, then build (25 min)

### The feature

Add an optional `status` filter to `GET /api/tickets`:

- `?status=open` returns tickets 1 and 4
- `?status=in_progress` returns ticket 2
- `?status=closed` returns ticket 3
- any other value returns **HTTP 400** with a JSON error
- no `status` returns every ticket, as today

### Step 1: Plan (10 min)

Press `Shift+Tab` until the mode indicator under the prompt says **plan mode**. In plan mode, Claude can read and think but can't change anything.

```text
Add an optional status filter to GET /api/tickets.
Allowed values: open, in_progress, closed. Return HTTP 400 for any other value.
Keep the current behaviour when status is left out.
Tell me your plan and any open questions.
```

**Before you approve, check that the plan:**

- follows the rules in `CLAUDE.md` (thin route, logic in the service, reused types)
- adds tests for each case, including the 400
- adds no new dependencies

If something's off, say so and ask for a new plan. Approve only when your group agrees.

### Step 2: Build (10 min)

Approve the plan and let it work. Stay in the default mode, so Claude asks before each edit and each command.

- Read each permission prompt before you answer. What is it asking to do?
- Say no to at least one request (press `Esc`), and tell it why. Watch how it changes course.
- For running the tests, choose the option that stops it asking again. Then type `/permissions` to see the rule it saved.

### Step 3: Check (5 min)

Don't take its word for it.

- Run `pytest` and `mypy` yourself. More than 2 tests should pass.
- Open **Source Control** in VS Code (`Ctrl+Shift+G` / `Cmd+Shift+G`) and click through every changed file.
- Can your group explain every change? If not, ask Claude.

**Done when** the tests pass and you'd approve this as a pull request.

---

## Exercise 4: Read your trace (10 min)

Run:

```bash
python scripts/trace_summary.py
```

It counts the tool calls by type and lists every command Claude ran.

**On your trace sheet, answer:**

1. How many tool calls in total? How many were reads, searches, edits and commands?
2. How many calls before the first edit?
3. Where did it check its own work?
4. Where did a human make a decision the agent couldn't?

---

## Stretch goals

Pick one if you finish early.

- **Let it run.** Run `/clear`, then switch to **accept edits** mode (`Shift+Tab`) and ask for a second feature: an optional `q` parameter that matches ticket titles, case-insensitive. Compare this trace with your Exercise 3 trace. What changed when you stopped approving each step?
- **Peek at MCP.** Type `/mcp` to see the MCP servers connected to your Claude Code. Ask Claude: "Which tools do you have, and which ones came from MCP?"
- **Look at the hook.** Open `.claude/settings.json` and `.claude/hooks/log_tool_call.py`. Next week you'll write your own.

---

## Share-out (15:30)

Each group shares one answer:

- What decision did **you** make that the agent couldn't?
- What surprised you in the trace?

---

## Starting over

To throw away all your changes in this folder:

```bash
git restore --staged --worktree -- .
git clean -fd -- .
```

The second command also deletes new files you created. Ignored files, such as the trace log, stay.
