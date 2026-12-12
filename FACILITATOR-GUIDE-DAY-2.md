# Facilitator guide: Day 2 afternoon

**Dec 16 · 14:00 to 16:00 · everyone in one room, groups of 4 to 5**

Goal: every group leaves with a working plugin that holds two skills, a subagent and a hook, and can say when to use each one.

## Run of show

| Time | What | You |
|---|---|---|
| 14:00 | Kick-off: same groups as Day 1, open `day-2` | Show `reference/` and say "look only after you've tried" |
| 14:10 | Exercise 0: Set up | Fix installs first. Python: `.venv` active before `claude` |
| 14:15 | Exercise 1: Settings and permissions | Start the rotation |
| 14:25 | Exercise 2: CLAUDE.md and a rule | |
| 14:35 | Exercise 3: Two skills | Spend the most time here |
| 14:55 | Exercise 4: A subagent | |
| 15:05 | Exercise 5: A hook that says no | |
| 15:15 | Exercise 6: Bundle it into a plugin | Help with JSON typos |
| 15:30 | Share-out: each group demos one piece | |
| 15:50 | Teaser for Dec 23 | "Next week this toolkit meets a new service and legacy code." |

## What to look for

| Exercise | Good sign | Nudge if you see |
|---|---|---|
| 1 | They try `cat .env` through Bash and talk about why a `Read` deny might not cover it | Nobody tried: ask "is a deny rule a wall or a sign?" |
| 2 | They reject some `/init` suggestions | Accepting everything: ask "would a new teammate need this line?" |
| 3a | They edit the skill's description before running it | Running it unread: ask "when would Claude load this?" |
| 3b | They see `api-conventions` load in the trace without being asked | They typed `/api-conventions`: it's hidden from the menu on purpose |
| 4 | They compare `/context` before and after | |
| 5 | Claude reads the hook's reason and changes course | The hook never fires: check the matcher and `/hooks` |
| 6 | `/ticket-toolkit:new-filter` shows up | `skills/` put inside `.claude-plugin/` by mistake |

## Common problems

| Problem | Fix |
|---|---|
| Settings Error at start | Strict JSON: no comments, no trailing commas. Claude Code offers to fix it. |
| Tests still ask for permission | The allow rule doesn't match the exact command. Check `/permissions`, or pick "Yes, and don't ask again" once. |
| Skill doesn't show in `/` | Wrong folder: it must be `.claude/skills/<name>/SKILL.md`. Run `/skills`. |
| Hook doesn't block | Matcher is case-sensitive (`Edit|Write|MultiEdit`). Python path: `.venv` not active, so `python` isn't found. |
| Plugin loads with no skills | `skills/` must sit next to `.claude-plugin/`, not inside it. Then `/reload-plugins`. |
| Every skill shows up twice | Expected: the originals in `.claude/` and the plugin's copies both load. The plugin's have the `ticket-toolkit:` prefix. |

## Share-out questions

- Which piece would you use on your own repo tomorrow?
- Where did Claude ignore an instruction that a hook would have enforced?
- What would you put in your team's plugin first?
