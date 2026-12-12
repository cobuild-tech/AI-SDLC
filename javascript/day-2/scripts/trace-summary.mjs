// Summarize .claude/tool-calls.log: how many calls of each tool, and what happened before the first edit.
//
// Run it from the day-1 folder:  npm run trace

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const EDIT_TOOLS = new Set(["Edit", "Write", "MultiEdit", "NotebookEdit"]);
const here = path.dirname(fileURLToPath(import.meta.url));
const log = path.join(here, "..", ".claude", "tool-calls.log");

if (!existsSync(log)) {
  console.log("No trace yet. Start Claude Code in this folder and give it a task first.");
  process.exit(1);
}

const calls = readFileSync(log, "utf8")
  .split("\n")
  .filter((line) => line.trim())
  .map((line) => {
    const [time, tool, ...rest] = line.trim().split(/\s+/);
    return { time, tool, detail: rest.join(" ") };
  });

const counts = new Map();
for (const { tool } of calls) counts.set(tool, (counts.get(tool) ?? 0) + 1);

console.log(`${calls.length} tool calls\n`);
for (const [tool, n] of [...counts].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${tool.padEnd(14)} ${String(n).padStart(3)}  ${"#".repeat(n)}`);
}

const firstEdit = calls.findIndex(({ tool }) => EDIT_TOOLS.has(tool));
console.log(firstEdit === -1 ? "\nNo edits yet." : `\nCalls before the first edit: ${firstEdit}`);

const commands = calls.filter(({ tool }) => tool === "Bash").map(({ detail }) => detail);
if (commands.length) {
  console.log("\nCommands it ran:");
  for (const c of commands) console.log(`  $ ${c}`);
}
