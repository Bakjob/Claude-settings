#!/usr/bin/env node
// PreToolUse hook: stops Claude from committing to or pushing protected
// branches, and from merging pull requests when a human merges. It exists as
// code because a rule in CLAUDE.md can be missed; exit code 2 blocks the
// command and shows Claude the reason.
//
// Reads the project's .claude/git-guard.json. Without that file it does
// nothing, so projects that work straight on main are never blocked.

const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { findViolation } = require("./guard-git-rules");

const BLOCK_EXIT_CODE = 2;
const CONFIG_FILE = path.join(".claude", "git-guard.json");

function runGit(directory, args) {
  try {
    return execFileSync("git", ["-C", directory, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return ""; // Not a git repo, so there is no branch to protect.
  }
}

const git = {
  currentBranch: (directory) => runGit(directory, ["branch", "--show-current"]),
  repoName: (directory) => path.basename(runGit(directory, ["rev-parse", "--show-toplevel"])),
};

function readConfig(projectDir) {
  try {
    return JSON.parse(fs.readFileSync(path.join(projectDir, CONFIG_FILE), "utf8"));
  } catch {
    return null;
  }
}

function main() {
  const input = JSON.parse(fs.readFileSync(0, "utf8"));
  const cwd = input.cwd || process.cwd();
  const config = readConfig(process.env.CLAUDE_PROJECT_DIR || cwd);
  if (!config) return;

  const violation = findViolation((input.tool_input || {}).command, cwd, config, git);
  if (violation) {
    process.stderr.write(`Blocked by the git guard (.claude/git-guard.json): ${violation}\n`);
    process.exit(BLOCK_EXIT_CODE);
  }
}

main();
