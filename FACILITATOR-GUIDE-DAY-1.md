# Facilitator guide: Day 1 afternoon

**Dec 9 · 14:00 to 16:00 · everyone in one room, groups of 4 to 5**

Goal: everyone has seen the agent loop with their own eyes, and has made at least one decision the agent couldn't.

## Run of show

| Time | What | You |
|---|---|---|
| 14:00 | Kick-off: form groups, pick a path, open the guide | Show the trace hook live in your own terminal (1 min) |
| 14:10 | Exercise 0: Set up | Walk the room. Fix installs first. |
| 14:20 | Exercise 1: Watch the loop | Start the rotation |
| 14:35 | Exercise 2: What Claude sees | |
| 14:45 | Exercise 3: Plan, then build | Spend the most time here |
| 15:10 | Exercise 4: Read your trace | |
| 15:20 | Stretch goals | |
| 15:30 | Share-out: one answer per group | Run it, collect surprises |
| 15:50 | Teaser for Dec 16 | "You just used a hook. Next week you build your own." |

## Rotation

About 20 minutes per group, in a fixed order, so every group gets you during Exercise 3. With 4 groups: group 1 at 14:20, group 2 at 14:40, group 3 at 15:00, group 4 at 15:20 (group 4 gets you first during setup instead).

## What to look for

| Exercise | Good sign | Nudge if you see |
|---|---|---|
| 1 | They read the trace, not just the answer | Nobody opened `Ctrl+O`: ask "how did it find that file?" |
| 2 | They link `CLAUDE.md` to the answer with no tool calls | They think it "remembers": point at `/context` |
| 3 | They push back on the plan at least once | Approving the first plan unread: ask "where do the tests go?" |
| 3 | They say no to one permission and give a reason | Clicking "yes" to everything: ask what the last prompt was |
| 4 | They can point to where the agent checked its own work | |

## Common problems

| Problem | Fix |
|---|---|
| `claude: command not found` | Open a new terminal. Then see https://code.claude.com/docs/en/troubleshoot-install |
| `.claude/tool-calls.log` never appears | Run `/hooks` to check the hook loaded. Python path: start `claude` from a terminal where `.venv` is active. |
| Folder trust prompt said no | Exit and start `claude` again in the lab folder |
| Source Control is empty | VS Code setting `openRepositoryInParentFolders` → `always`, then reopen the folder |
| Tests fail before any change | They're in the wrong folder, or (Python) the venv isn't active |

## Share-out questions

- What decision did **you** make that the agent couldn't?
- What surprised you in the trace?
- How many calls before the first edit? (Collect numbers from each group and compare.)
