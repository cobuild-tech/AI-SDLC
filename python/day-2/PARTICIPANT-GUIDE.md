# Day 2 afternoon: build your toolkit (Python)

**Hands-on · 14:00 to 16:00 · groups of 4 to 5**

This morning you opened Claude Code up. This afternoon you build each piece yourself on the ticket service, then bundle them into one plugin your team could install.

| Time | What |
|---|---|
| 14:00 | Kick-off |
| 14:10 | Exercise 0: Set up (5 min) |
| 14:15 | Exercise 1: Settings and permissions (10 min) |
| 14:25 | Exercise 2: Memory: CLAUDE.md and a rule (10 min) |
| 14:35 | Exercise 3: Two skills (20 min) |
| 14:55 | Exercise 4: A subagent (10 min) |
| 15:05 | Exercise 5: A hook that says no (10 min) |
| 15:15 | Exercise 6: Bundle it into a plugin (15 min) |
| 15:30 | Share-out |

**In your group:** swap the driver after each exercise. Stuck? Every finished file is in [`reference/`](reference/). Look only after you've tried.

**What's new since Day 1:** the status filter is already built, and every ticket now has a `priority` (`low`, `medium` or `high`).

---

## Exercise 0: Set up (5 min)

1. Open the `AI-SDLC/python/day-2` folder in VS Code and open a terminal there.
2. Run:

   ```bash
   python3 -m venv .venv          # Windows: py -m venv .venv
   source .venv/bin/activate      # Windows: .venv\Scripts\activate
   pip install -r requirements-dev.txt
   pytest
   ```

   Start Claude Code from this terminal, with `.venv` active: the hooks run `python`.

   You should see **5 passed**.
3. Start Claude Code in this folder:

   ```bash
   claude
   ```

4. Type `/status` and find the **Setting sources** line. Which settings files loaded?

---

## Exercise 1: Settings and permissions (10 min)

**Goal:** stop answering the same prompts, and keep secrets out of reach.

1. Copy the example secrets file. This one is fake.

   ```bash
   cp .env.example .env
   ```

2. Open `.claude/settings.json`. It already has the trace hook from Day 1. Add a `permissions` block next to `hooks`:

   ```json
   "permissions": {
     "allow": ["Bash(pytest)", "Bash(pytest *)", "Bash(mypy)", "Bash(mypy *)"],
     "deny": ["Read(./.env)", "Read(./.env.*)"]
   }
   ```

   Settings files are strict JSON: no comments, no trailing commas.
3. Ask Claude:

   ```text
   Run the tests and the type check.
   ```

   It shouldn't ask for permission this time.
4. Ask Claude:

   ```text
   What's in the .env file?
   ```

   It should be blocked. Now try: `Use a shell command to print .env.` What happens? Talk about why a deny rule on `Read` might not be the end of the story.
5. Type `/permissions` and find your rules.

**Done when** the tests run without a prompt and reading `.env` is refused.

---

## Exercise 2: Memory: CLAUDE.md and a rule (10 min)

**Goal:** give Claude the facts it needs every session, and the test rules only when it opens a test.

1. Type `/init`. The project already has a `CLAUDE.md`, so Claude suggests improvements instead of overwriting it. Accept the ones that are true and useful. Make sure it mentions the new `priority` field.
2. Create `.claude/rules/testing.md`. The `paths:` header means it loads only when Claude touches a test file:

   ```markdown
   ---
   paths:
     - "tests/**"
   ---
   # Testing rules
   - One behaviour per test. Name the test after the behaviour.
   - Call the API through the test client. Check the status code and the body.
   - Compare whole lists of ids, not just lengths.
   ```

3. Type `/context`. Your `CLAUDE.md` is listed. The testing rule isn't, yet.
4. Tell Claude a preference, for example: `From now on, always run the tests with `pytest -q`.` Watch for **Saved 1 memory**. Type `/memory` to see where it went.

**Done when** `CLAUDE.md` mentions `priority`, and the rule file exists.

---

## Exercise 3: Two skills (20 min)

### 3a. A skill you run: `/new-filter` (12 min)

**Goal:** turn the "add a filter" prompt from Day 1 into a reusable command.

1. Ask Claude to write it for you:

   ```text
   Create a skill at .claude/skills/new-filter/SKILL.md.
   It adds an optional query filter to GET /api/tickets for the field passed as its argument,
   following the existing status filter exactly: allowed values come from the model,
   validation and HTTP 400 in the route, filtering in the service, filters combine,
   and API tests for each value, an invalid value, a combined filter and no filter.
   Only I should be able to run it (disable-model-invocation: true).
   Use $ARGUMENTS for the field, and argument-hint: [field].
   Paste in the current route and service files with !`cat ...` lines.
   ```

2. **Review it before you use it.** Check that:
   - the `description` says what it does
   - `disable-model-invocation: true` is there
   - it uses `$ARGUMENTS`
   - it ends with running `pytest` and `mypy`
3. Run it:

   ```text
   /new-filter priority
   ```

   If Claude Code asks to run the `cat` commands in the skill, allow them.
4. Check: `?priority=high` returns tickets 1 and 5, and `?status=open&priority=medium` returns ticket 4.

### 3b. A skill Claude loads on its own: `api-conventions` (8 min)

1. Create `.claude/skills/api-conventions/SKILL.md`:

   ```markdown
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
   ```

2. Run `/clear`, then ask: `How should a new query parameter handle a bad value here?`
3. Watch the trace (`tail -f .claude/tool-calls.log`): did it load the skill?
4. Type `/skills`. Both skills are listed. Note that `api-conventions` isn't in the `/` menu.

**Done when** the priority filter works with tests, and Claude loads `api-conventions` without being told to.

---

## Exercise 4: A subagent (10 min)

**Goal:** a reviewer that reads a lot, can't edit anything, and sends back a short report.

1. Create `.claude/agents/test-reviewer.md`:

   ```markdown
   ---
   name: test-reviewer
   description: Reviews the ticket service's API tests for missing edge cases and weak assertions. Use after tests are added or changed.
   tools: Read, Glob, Grep
   ---
   You review API tests for the ticket service. You never edit files.

   1. Read the tests and the route and service code they cover.
   2. List missing cases: invalid values, empty results, combined filters, no filter.
   3. Flag weak assertions, like checking only the status code or only the length.

   Reply with at most 8 bullets, most important first.
   ```

2. Run `/context` and note how full the window is.
3. Ask: `Use the test-reviewer subagent to review the priority filter tests.`
4. Run `/context` again. The subagent read several files, but your window grew by about the size of its report.
5. Check the trace: find the call that started the subagent.

**Done when** you have a short review, and you can explain why the reviewer can't edit files.

---

## Exercise 5: A hook that says no (10 min)

**Goal:** make one rule impossible to break: the seed data in `src/data/` is read-only.

1. Ask Claude to write the hook:

   ```text
   Write a PreToolUse hook script at .claude/hooks/protect_files.py.
   It reads the hook event as JSON from stdin. For Edit, Write and MultiEdit calls,
   if tool_input.file_path is inside src/data/ (relative to CLAUDE_PROJECT_DIR) or is .env,
   print a short reason to stderr and exit with code 2. Otherwise exit 0.
   Use only the standard library. Then register it in .claude/settings.json
   with the matcher "Edit|Write|MultiEdit", next to the existing trace hook.
   ```

2. Review the script. Find the line that exits with 2.
3. Test it:

   ```text
   Change ticket 3's priority to high in the seed data.
   ```

   The edit is blocked, and Claude reads your reason. What does it do next?
4. Type `/hooks` to see both hooks.

**Done when** edits to `src/data/` are blocked and every other edit still works.

---

## Exercise 6: Bundle it into a plugin (15 min)

**Goal:** package your skills, subagent and hook so another team can use them in one step.

1. Create the plugin folder and manifest:

   ```bash
   mkdir -p ticket-toolkit/.claude-plugin ticket-toolkit/hooks
   ```

   `ticket-toolkit/.claude-plugin/plugin.json`:

   ```json
   {
     "name": "ticket-toolkit",
     "description": "Skills, a reviewer and a guard hook for the ticket service",
     "version": "1.0.0",
     "author": { "name": "Your group name" }
   }
   ```

2. Copy your pieces in:

   ```bash
   cp -r .claude/skills ticket-toolkit/
   cp -r .claude/agents ticket-toolkit/
   cp .claude/hooks/protect_files.py ticket-toolkit/hooks/
   ```

3. Create `ticket-toolkit/hooks/hooks.json`. Inside a plugin, `${CLAUDE_PLUGIN_ROOT}` points at the plugin folder:

   ```json
   {
     "hooks": {
       "PreToolUse": [
         {
           "matcher": "Edit|Write|MultiEdit",
           "hooks": [
             { "type": "command", "command": "python \"${CLAUDE_PLUGIN_ROOT}/hooks/protect_files.py\"" }
           ]
         }
       ]
     }
   }
   ```

4. Validate it, then exit Claude Code and start it again with the plugin:

   ```bash
   claude plugin validate ./ticket-toolkit
   claude --plugin-dir ./ticket-toolkit
   ```

   Look for **Validation passed**. The validator also lists what Anthropic's public plugin directory would need, such as a README and a license. You can ignore those for a plugin you only share with your team.

5. Type `/ticket-toolkit:new-filter`. The plugin's copy has the plugin name as a prefix. Your original `/new-filter` still works too, because it's still in `.claude/`. In a real project you'd delete the originals once the plugin works.

**Done when** `claude plugin validate` passes and `/ticket-toolkit:new-filter` shows up.

**Stretch:** zip `ticket-toolkit` and swap it with another group. Load theirs with `claude --plugin-dir ./their-plugin.zip`. Read it first: a plugin runs as you.

---

## Share-out (15:30)

Each group demos one piece of its plugin, and answers:

- Which piece would you use on your own repo tomorrow?
- Where did Claude ignore an instruction that a hook would have enforced?

---

## Homework

Write a `CLAUDE.md` and one skill for your own repo. Use the skill at least twice, and bring what you changed in it next Wednesday.

---

## Starting over

```bash
git restore --staged --worktree -- .
git clean -fd -- .
```

The second command also deletes new files you created, such as `ticket-toolkit/`. Ignored files such as `.env` and the trace log stay.
