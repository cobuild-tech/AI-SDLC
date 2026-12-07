// Write one line to .claude/tool-calls.log for every tool call Claude Code asks to make.
//
// Claude Code runs this as a PreToolUse hook (see .claude/settings.json). It only
// records the call. It never blocks or changes it, and it never prints anything.

import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const KEYS = ["file_path", "notebook_path", "command", "pattern", "path", "url", "query", "description", "prompt"];

function summarize(input, root) {
  for (const key of KEYS) {
    let value = input[key];
    if (typeof value === "string" && value) {
      if (value.startsWith(root + path.sep)) value = path.relative(root, value);
      return value.split(/\s+/).join(" ").slice(0, 100);
    }
  }
  return JSON.stringify(input).slice(0, 100);
}

let raw = "";
process.stdin.on("data", (chunk) => (raw += chunk));
process.stdin.on("end", () => {
  try {
    const event = JSON.parse(raw);
    const tool = event.tool_name ?? "?";
    const root = process.env.CLAUDE_PROJECT_DIR || event.cwd || ".";
    const input = event.tool_input && typeof event.tool_input === "object" ? event.tool_input : {};
    const time = new Date().toTimeString().slice(0, 8);
    const dir = path.join(root, ".claude");
    mkdirSync(dir, { recursive: true });
    appendFileSync(path.join(dir, "tool-calls.log"), `${time}  ${tool.padEnd(14)} ${summarize(input, root)}\n`);
  } catch {
    // Never get in Claude's way.
  }
  process.exit(0);
});
