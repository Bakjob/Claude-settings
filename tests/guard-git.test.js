// Run with: node --test tests/
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { findViolation } = require("../plugins/bakjob-core/scripts/guard-git-rules");

const ROOT = path.resolve("/work/project");
const SIBLING = path.resolve("/work/api");

// A fake git: which branch each directory is on, and which repo it belongs to.
function fakeGit(branches) {
  return {
    currentBranch: (directory) => branches[path.resolve(directory)] || "",
    repoName: (directory) => path.basename(path.resolve(directory)),
  };
}

const config = { protectedBranches: ["main"], protectedPrefixes: ["release/"], blockPrMerge: true };
const onMain = fakeGit({ [ROOT]: "main" });
const onFeature = fakeGit({ [ROOT]: "feature/x" });

const check = (command, git = onFeature, cfg = config) => findViolation(command, ROOT, cfg, git);

test("blocks commit-creating commands on a protected branch", () => {
  for (const sub of ["commit -m x", "merge feature/x", "rebase main", "cherry-pick abc", "revert abc", "am p.patch"]) {
    assert.match(check(`git ${sub}`, onMain), /protected branch main/, sub);
  }
});

test("allows commits on a feature branch and pulls on main", () => {
  assert.equal(check("git commit -m x"), null);
  assert.equal(check("git pull", onMain), null);
  assert.equal(check("git status", onMain), null);
});

test("blocks pushes to a protected branch in every spelling", () => {
  assert.match(check("git push origin main"), /push to the protected branch main/);
  assert.match(check("git push origin HEAD:main"), /main/);
  assert.match(check("git push origin +feature/x:refs/heads/main"), /main/);
  assert.match(check("git push origin release/1.0"), /release\/1.0/);
  assert.match(check("git push --all origin"), /main/);
  assert.match(check("git push", onMain), /main/);
  assert.match(check("git push origin HEAD", onMain), /main/);
});

test("allows pushes to a feature branch", () => {
  assert.equal(check("git push -u origin feature/x"), null);
  assert.equal(check("git push"), null);
});

test("follows -C and cd into another repository", () => {
  const git = fakeGit({ [ROOT]: "feature/x", [SIBLING]: "main" });
  assert.match(check("git -C ../api commit -m x", git), /main/);
  assert.match(check("cd ../api && git commit -m x", git), /main/);
  assert.match(check("Set-Location ../api; git commit -m x", git), /main/);
  assert.equal(check("cd ../api && git status", git), null);
});

test("per-repository branches override the defaults", () => {
  const git = fakeGit({ [ROOT]: "main", [SIBLING]: "dev" });
  const cfg = { ...config, repos: { project: { protectedBranches: [] }, api: { protectedBranches: ["dev"] } } };
  assert.equal(check("git commit -m x", git, cfg), null);
  assert.match(check("git -C ../api commit -m x", git, cfg), /protected branch dev/);
});

test("blocks merging a pull request only when the human merges", () => {
  assert.match(check("gh pr merge 12 --squash"), /human merges/);
  assert.match(check("gh api -X PUT repos/o/r/pulls/12/merge"), /human merges/);
  assert.equal(check("gh pr merge 12", onFeature, { ...config, blockPrMerge: false }), null);
  assert.equal(check("gh pr view 12"), null);
});

test("text inside quotes or a heredoc is data, not a command", () => {
  assert.equal(check('gh issue create --body "never run gh pr merge; git push origin main"'), null);
  assert.equal(check("git commit -F - <<'EOF'\ngh pr merge 1\ngit push origin main\nEOF"), null);
  assert.equal(check("git commit -m 'fix && git push origin main'"), null);
});

test("finishing or aborting a pull on a protected branch is allowed", () => {
  for (const sub of ["merge --abort", "rebase --abort", "rebase --continue", "cherry-pick --quit", "rebase --skip"]) {
    assert.equal(check(`git ${sub}`, onMain), null, sub);
  }
});

test("subshells and escaped spaces still reach the right repository", () => {
  const git = fakeGit({ [ROOT]: "feature/x", [SIBLING]: "main", [path.resolve("/work/my repo")]: "main" });
  assert.match(check("(cd ../api && git commit -m y)", git), /main/);
  assert.match(check("{ cd ../api; git commit -m y; }", git), /main/);
  assert.match(check("cd ../my\\ repo && git commit -m y", git), /main/);
});

test("push options with values don't hide the target", () => {
  assert.match(check("git push -o ci.skip origin", onMain), /main/);
  assert.match(check("git push --push-option ci.skip origin main"), /main/);
  assert.match(check("git push origin @:main"), /main/);
});

test("gh flags before or between the subcommands don't hide a merge", () => {
  assert.match(check("gh -R o/r pr merge 12"), /human merges/);
  assert.match(check("gh pr -R o/r merge 12"), /human merges/);
  assert.match(check("gh api graphql -f query='mutation { mergePullRequest(input: {}) { clientMutationId } }'"), /human merges/);
});

test("PowerShell here-strings and escaped quotes are data", () => {
  assert.equal(check("git commit -m @'\nIt's done\ngit push origin main\n'@"), null);
  assert.equal(check('git commit -m @"\nsay "hi"; git push origin main\n"@'), null);
  assert.equal(check('Write-Output "a`"; git push origin main; `""'), null);
});

test("malformed git invocations don't crash", () => {
  assert.doesNotThrow(() => check("git -C"));
  assert.doesNotThrow(() => check("git"));
  assert.doesNotThrow(() => check(undefined));
});

test("an empty config protects nothing", () => {
  assert.equal(check("git commit -m x", onMain, {}), null);
  assert.equal(check("git push origin main", onMain, {}), null);
});
