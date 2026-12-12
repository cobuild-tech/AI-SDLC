# Reference answers

Finished versions of everything you build in the Day 2 lab. Try first, then compare.

The folder is called `claude/`, not `.claude/`, so Claude Code doesn't load these files while you work. To use one, copy it into place, for example:

```bash
mkdir -p .claude/skills
cp -r reference/claude/skills/new-filter .claude/skills/
```

| Exercise | Reference |
|---|---|
| 1. Settings and permissions | `claude/settings.json` |
| 2. CLAUDE.md and a rule | `CLAUDE.md`, `claude/rules/testing.md` |
| 3. Skills | `claude/skills/new-filter/`, `claude/skills/api-conventions/` |
| 4. Subagent | `claude/agents/test-reviewer.md` |
| 5. Hook | `claude/hooks/protect-files.mjs`, registered in `claude/settings.json` |
| 6. Plugin | `ticket-toolkit/` (try `claude plugin validate ./reference/ticket-toolkit`) |
