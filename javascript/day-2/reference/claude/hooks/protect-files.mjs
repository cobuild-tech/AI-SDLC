// Block edits to files that must not change in this lab: the seed data and .env.
//
// Claude Code runs this as a PreToolUse hook on Edit, Write and MultiEdit.
// Exit 0 lets the call through. Exit 2 blocks it, and what we print to stderr
// goes back to Claude so it can change its approach.

import path from "node:path";

const PROTECTED_DIRS = ["src/data/"];
const PROTECTED_FILES = [".env"];
const EDIT_TOOLS = new Set(["Edit", "Write", "MultiEdit"]);

let raw = "";
process.stdin.on("data", (chunk) => (raw += chunk));
process.stdin.on("end", () => {
  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    console.error("Blocked: the hook couldn't read its input.");
    process.exit(2);
  }

  if (!EDIT_TOOLS.has(event.tool_name)) process.exit(0);

  let file = event.tool_input?.file_path ?? "";
  const root = process.env.CLAUDE_PROJECT_DIR || event.cwd || "";
  if (root && path.isAbsolute(file)) file = path.relative(root, file);
  file = file.split(path.sep).join("/");

  if (PROTECTED_DIRS.some((dir) => file.startsWith(dir)) || PROTECTED_FILES.includes(file)) {
    console.error(
      `Blocked: ${file} is protected. The seed data in src/data/ and .env are read-only in this lab. ` +
        "Change the services or the tests instead."
    );
    process.exit(2);
  }
  process.exit(0);
});
