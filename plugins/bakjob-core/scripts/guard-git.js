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

function readInput() {
  const raw = fs.readFileSync(0, "utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

function block(reason) {
  process.stderr.write(`Blocked by the git guard (.claude/git-guard.json): ${reason}\n`);
  process.exit(BLOCK_EXIT_CODE);
}

function main() {
  const config = readConfig(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  if (!config) return;

  // Any exit code other than 2 lets the command run, so an unexpected error
  // must block rather than crash: a guard that fails open isn't a guard.
  try {
    const input = readInput();
    const violation = findViolation((input.tool_input || {}).command, input.cwd || process.cwd(), config, git);
    if (violation) block(violation);
  } catch (error) {
    block(`the guard could not check this command (${error.message}). Run it in a simpler form, or ask the user.`);
  }
}

main();
