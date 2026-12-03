// Pure rules for the git guard hook: given a shell command, the directory it
// runs in and the project's guard config, decide whether to block it.
// Kept free of I/O so it can be tested; guard-git.js does the I/O.

const path = require("path");

// Commands that create commits on the checked-out branch. `pull` is left out
// on purpose: a protected base branch must still be updatable.
const COMMIT_CREATING_COMMANDS = new Set(["commit", "merge", "rebase", "cherry-pick", "revert", "am"]);
const GIT_OPTIONS_WITH_VALUE = new Set(["-C", "-c", "--git-dir", "--work-tree", "--namespace"]);
const CHANGE_DIRECTORY_COMMANDS = new Set(["cd", "set-location", "sl", "pushd", "push-location"]);
const SEGMENT_SEPARATORS = /&&|\|\||;|\||\r?\n/;

// Splitting on separators inside quotes would turn a commit message or an
// issue body into fake commands, so quoted text is masked first. A heredoc
// body is dropped for the same reason: it is data, never a command.
function stripHeredocBodies(command) {
  return command.replace(/<<-?\s*['"]?(\w+)['"]?[^\n]*\n[\s\S]*?\n\s*\1\s*(?=\n|$)/g, "");
}

function maskQuoted(command) {
  return command.replace(/"[^"]*"|'[^']*'/g, (quoted) => quoted.replace(/[;&|\n]/g, " "));
}

function splitIntoSegments(command) {
  return maskQuoted(stripHeredocBodies(command)).split(SEGMENT_SEPARATORS);
}

function tokenize(segment) {
  const tokens = (segment.match(/"[^"]*"|'[^']*'|\S+/g) || []).map((token) => token.replace(/^["']|["']$/g, ""));
  // PowerShell's call operator and inline env assignments are not the command.
  while (tokens.length && (tokens[0] === "&" || /^\w+=/.test(tokens[0]))) tokens.shift();
  return tokens;
}

// Git Bash writes /d/folder, but Node runs git without Git Bash's path translation.
function toNativePath(target) {
  return target.replace(/^\/([a-zA-Z])(?=\/|$)/, "$1:");
}

function resolveDirectory(base, target) {
  return path.resolve(base, toNativePath(target));
}

function protectionFor(config, repoName) {
  const override = (config.repos || {})[repoName] || {};
  return {
    branches: new Set(override.protectedBranches || config.protectedBranches || []),
    prefixes: override.protectedPrefixes || config.protectedPrefixes || [],
  };
}

function isProtected(branch, protection) {
  if (!branch) return false;
  return protection.branches.has(branch) || protection.prefixes.some((prefix) => branch.startsWith(prefix));
}

function parseGitInvocation(tokens, cwd) {
  let directory = cwd;
  let index = 1;
  while (index < tokens.length && tokens[index].startsWith("-")) {
    if (tokens[index] === "-C") directory = resolveDirectory(directory, tokens[index + 1]);
    index += GIT_OPTIONS_WITH_VALUE.has(tokens[index]) ? 2 : 1;
  }
  return { directory, subcommand: tokens[index], args: tokens.slice(index + 1) };
}

function pushTargets(args, branch, protection) {
  if (args.includes("--all") || args.includes("--mirror")) return [...protection.branches];
  const refspecs = args.filter((arg) => !arg.startsWith("-")).slice(1);
  if (refspecs.length === 0) return [branch];
  return refspecs.map((refspec) => {
    const destination = refspec.replace(/^\+/, "").split(":").pop().replace(/^refs\/heads\//, "");
    return destination === "HEAD" ? branch : destination;
  });
}

function gitViolation(tokens, cwd, config, git) {
  const { directory, subcommand, args } = parseGitInvocation(tokens, cwd);
  const branch = git.currentBranch(directory);
  const protection = protectionFor(config, git.repoName(directory));

  if (COMMIT_CREATING_COMMANDS.has(subcommand) && isProtected(branch, protection)) {
    return `git ${subcommand} on the protected branch ${branch}. Create or switch to a branch of your own first.`;
  }
  if (subcommand === "push") {
    const target = pushTargets(args, branch, protection).find((name) => isProtected(name, protection));
    if (target) return `git push to the protected branch ${target}. Changes reach it through a pull request.`;
  }
  return null;
}

function isPullRequestMerge(tokens) {
  if (!/^gh(\.exe)?$/i.test(tokens[0])) return false;
  if (tokens[1] === "pr" && tokens[2] === "merge") return true;
  return tokens[1] === "api" && tokens.some((token) => /\/pulls\/\d+\/merge$/.test(token));
}

function findViolation(command, cwd, config, git) {
  let directory = cwd;
  for (const segment of splitIntoSegments(command || "")) {
    const tokens = tokenize(segment);
    if (tokens.length === 0) continue;

    if (CHANGE_DIRECTORY_COMMANDS.has(tokens[0].toLowerCase()) && tokens.length > 1) {
      directory = resolveDirectory(directory, tokens[tokens.length - 1]);
      continue;
    }
    if (/^git(\.exe)?$/i.test(tokens[0])) {
      const violation = gitViolation(tokens, directory, config, git);
      if (violation) return violation;
      continue;
    }
    if (config.blockPrMerge && isPullRequestMerge(tokens)) {
      return "merging a pull request. In this project a human merges.";
    }
  }
  return null;
}

module.exports = { findViolation };
