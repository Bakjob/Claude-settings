# Generating the project setup

Runs only after the user confirmed the summary. `SKILL_DIR`, `LIB`, `TARGET`
and the answer sheet come from [SKILL.md](SKILL.md) and
[questions.md](questions.md). The files written here are what the plugins
read, so they must match [project-facts.md](project-facts.md).
`DOCS` below means the docs folder the user chose (`vault/` or `docs/`).

Write everything in the languages the user picked: docs language for
`CLAUDE.md` and the vault, commit language for the first commit. Template
files are in English; translate them when the docs language is not English,
but keep the file names and the section headings that
[project-facts.md](project-facts.md) names as they are, so the plugins find
them.

## 1. CLAUDE.md

Start from `SKILL_DIR/CLAUDE-template.md` and write `TARGET/CLAUDE.md`:

- Fill every placeholder from the answer sheet. `[DOCS_DIR]` is the folder
  name without a trailing slash where a path follows (`vault/hard-rules.md`,
  not `vault//hard-rules.md`) and `` `vault/` `` in running text.
  `[HARD_RULES_FILE]` is `hard-rules.md`, `[RUNNING_FILE]` is `running.md`
  (both created in step 3). [examples/](https://github.com/Bakjob/Claude-settings/tree/main/examples)
  shows three filled-in results.
- **Language rule:** state the four languages separately (code, docs, UI,
  commits) plus the chat language. Drop the em dash line if the user dropped
  that rule.
- **Issue tracker:** pick the variant in section 5 below.
- **Push back:** "Grill me" keeps the section as is. "Flag clear problems"
  shortens it to the first paragraph. "Build what I say" replaces
  it with one line: flag a conflict with a decision or hard rule once, then
  build what was asked. Drop the `artifact-question-desk` sentence if the
  user chose terminal questions.
- **Careful: this system already works:** keep it only when Live is yes
  and `bakjob-live` is enabled. If Live is yes but the user dropped
  `bakjob-live` in round 12, keep the section without the `impact` and
  `try-locally` mentions (the warning's "Could affect" is then found by
  hand); otherwise delete it. `[SHARED_CODE]`
  is the confirmed list of shared code, `[SENSITIVE_AREAS]` the Sensitive
  areas answer in plain words. With an Integration branch, fill
  `[INTEGRATION_BRANCH]` and `[RELEASE_BRANCH]` (usually `main`); without
  one, delete the "Before fixing a bug" paragraph.
- **Who you're working with:** only when People = "per person". One table
  row per person; `[PERSONAL_SECTIONS]` becomes a `#### <Name>` subsection
  per person: the bootstrapping person's from their Working style answers,
  the others with one line "_<Name> fills this in: how they want Claude to
  work._". Branch names in the Git workflow section get the prefix. Delete
  the section otherwise, and put the bootstrapping person's Working style
  answers in "Working style" instead.
- **Working style:** one bullet per chosen option, in the user's docs
  language:
  - analogies: "Explain new terms briefly when they come up, with an
    everyday analogy or a well-known idiom first, then the real explanation.
    Use the `explain` skill." In per-person mode this bullet, like every
    pick, goes in that person's own subsection, with "new to the domain"
    in it; otherwise also add "the user is new to the domain" to the first
    paragraph's context.
  - code changes: "After changing code, show the most important parts as
    short snippets with `path:line` and one line on what they do. Only the
    core (new logic, changed conditions, new routes or fields), not
    formatting or tests that repeat the code."
  - time estimates: "Never give time estimates (hours, days) for work, in
    answers, issues or plans."
  - short docs: "Docs you write are short: fragments over full sentences,
    no filler, no repetition. Facts, file names, issue numbers and the
    *why* stay."
  Keep the vendor-docs bullet whatever was chosen.
- **Careful: this system already works**, small support requests: keep the
  paragraph only when the project has users who ask for support (a web app
  or service); drop it for a game or a library.
- **Clean code:** keep it for "The template's clean code standard"; for "Lighter", keep only
  the names, no-dead-code, comments-explain-why and write-down-what-was-hard
  bullets.
- **Review before reporting:** keep it when `bakjob-core` is enabled. Drop
  the security bullet for a project with no login, users or personal data
  (a static site, a single-player game); add it back with `feed` when that
  changes. Without `bakjob-core`, keep only the last bullet.
- **Git workflow:** rewrite the bullets to match the answers, not the
  template's defaults: branch strategy, who merges, what Claude may do
  without asking, commit style, PR title convention. If there is no git,
  replace the section with one line saying so.
- **Configurable options:** keep only if the project will have a settings
  system; otherwise delete.
- **Skills and agents:** list the plugins step 4 puts in the project and,
  one line each, what they bring.
- Delete the template's "Filling in this template" section.

### Setup in its own repository

With Layout "its own repository" (round 2):

- **Repositories section:** one row per code repository: folder name, path
  relative to `TARGET` (`../api`), one line on what it is, its base branch.
  `[SETUP_REPO_COMMITS]` from the Setup commits answer, e.g. "commit and
  push changes to `CLAUDE.md`, `.claude/` and the vault as they happen,
  straight on `main`; pull with rebase first, and stop and ask on a
  conflict". Otherwise delete the section.
- **Git workflow** describes the code repositories; name the base branch
  per repository when they differ.
- Stack, commands and CI belong to the code repositories. Write nothing
  into them unless the summary listed the file and the user approved it.

## 2. Vault

Skip if Vault = None (then `DOCS` is just a folder for `hard-rules.md` and
`running.md`, default `docs/`).

Copy `SKILL_DIR/vault-template/` to `TARGET/DOCS`, fill its placeholders, then:

- **Light:** delete `progress/` mentions from `README.md` and don't create the
  folder. Write the whole answer sheet to `DOCS/setup.md` instead, so `feed`
  can start from it later.
- **Full:** create `progress/YYYY-MM-DD-bootstrap.md` (today's date) with the
  whole answer sheet as a table, so a later session can see why the setup
  looks the way it does.
- Each extra folder gets a `README.md` saying what belongs there. For
  `game-design/`, seed sections: core loop, mechanics, progression, tuning
  values (pointing at the config file once it exists).
- `status/current-status.md`: "Bootstrapped on YYYY-MM-DD, no code yet" (or
  what pre-flight found in existing code).
- `status/open-questions.md`: every fact the enabled plugins need that
  can't be known yet, as "add X to running.md once Y exists".

## 3. The fact files

Write these exactly in the shape [project-facts.md](project-facts.md)
describes.

- `DOCS/hard-rules.md`: short. Only rules that follow directly from the
  answers (languages, em dashes, commit style, "never commit to main" if
  feature branches were chosen) plus stack-specific ones that are always
  true, for example for Godot "never hand-edit `.import` files or `.godot/`",
  for Unity "never edit `.meta` files by hand; keep them committed". If
  Config file = Yes, add the **Config file** line with the path and the
  categories of value that belong there.
- `DOCS/running.md`: the `## Setup`, `## Dev`, `## Build`, `## Test`,
  `## Lint and format`, `## Smoke test` and `## Deploy` sections, with the
  commands for the stack and package manager. For a project with no code
  yet, list the commands the chosen stack will use and say they apply once
  it is scaffolded. A section with nothing known yet says so in one line
  ("No smoke test yet") rather than being left out. `## Deploy` gets the
  platform, domain and production branch from round 11, and a
  `.env.example` is created if the stack uses environment variables.
  If `bakjob-live` is enabled, add `## Isolated test environment` in the
  shape [project-facts.md](project-facts.md) describes, filled from what the
  user said; whatever isn't known yet goes to open questions.
- With the setup in its own repository, every command in `running.md` says
  which repository it runs in (`cd ../api && pnpm test`, or a
  `### api` subsection per repository under each heading).
- `DOCS/map/<repo>.md` per code repository, if map/ was chosen: front
  matter `checked_against: <short commit of the base branch>`, then what it
  does, what it talks to (calls in and out, shared data, shared packages),
  and what breaks elsewhere when it changes. Fill it from pre-flight's
  reading; mark what isn't known yet. A `map/README.md` lists the files and
  the connections that are easy to miss.
- `DOCS/quality-targets.md`, if `bakjob-web` is enabled and a quality bar
  was chosen: the thresholds, WCAG level, meta title convention and JSON-LD
  schemas per page type.
- `DOCS/quality-targets.md`, if `bakjob-game` is enabled: target
  platforms, the frame rate from Performance (and the budget in ms), and
  memory/load-time budgets marked "not set yet" until they are, and an
  `## Accessibility` part with the tier from Accessibility.
- `DOCS/design/page-families.md`, if Page families = Yes: a heading per
  family with an empty route/arc table, for `content-page-family` to fill as
  pages get built.

## 4. Put the skills and agents in the project

Depends on **Install mode** from round 12. Either way, the plugins' skills
need no editing: they read the fact files from step 3.

### Plugins (the default)

For each accepted plugin, from inside `TARGET`:

```
claude plugin install <plugin>@bakjob --scope project
```

Project scope writes the plugin into `enabledPlugins` in
`TARGET/.claude/settings.json`, so it is active only in this project. The
install does **not** record where the marketplace comes from, so always add
`extraKnownMarketplaces` yourself; with it, anyone else who opens the project
is offered the same plugins. If the install command isn't available, write
both keys by hand:

```json
{
  "extraKnownMarketplaces": {
    "bakjob": { "source": { "source": "github", "repo": "Bakjob/Claude-settings" } }
  },
  "enabledPlugins": { "bakjob-core@bakjob": true, "bakjob-github@bakjob": true }
}
```

Record an **Install mode** row `Plugins` in the answer sheet. Tell the user
to restart Claude Code (or run `/reload-plugins` if this version has it) so
the new plugins load. The plugins live in `~/.claude/plugins`, outside the
project; say so once.

### Copy (the option): everything under `.claude/`

For each plugin the user accepted in round 12, copy from
`LIB/plugins/<plugin>/`:

- every `skills/<name>/` folder, whole (including `references/` and any
  `.html`), to `TARGET/.claude/skills/<name>/`
- every `agents/*.md` to `TARGET/.claude/agents/`
- every file in `scripts/` to `TARGET/.claude/scripts/` (`bakjob-core`'s git
  guard); its hook is registered in step 6, since a copied `hooks/hooks.json`
  is never loaded

Also copy the three skills of `bakjob-surdeg` (`bootstrap`, `feed`,
`doctor`) to `TARGET/.claude/skills/`, folder names unchanged (`feed` and
`doctor` link to `../bootstrap/`), so changing or checking the setup later
works from inside the project too.

- If a file or folder of that name already exists in `TARGET/.claude/`, show
  how it differs and ask; never overwrite silently.
- Write no `enabledPlugins` and no `extraKnownMarketplaces`: the project must
  not depend on anything outside its folder. Skills are invoked by plain name
  (`/feed`, `/doctor`), not `/bakjob-surdeg:feed`.
- Record in the answer sheet (the `progress/*-bootstrap.md` entry, or
  `DOCS/setup.md`) an **Install mode** row: `Copy`, plus each copied plugin
  with its `version` from `LIB/plugins/<plugin>/.claude-plugin/plugin.json`
  and, if `LIB` is a git repo, `git -C LIB rev-parse --short HEAD`. `feed`
  and `doctor` compare against it to tell whether a copy is out of date.
- Tell the user the copies don't update on their own: `feed` refreshes them.

## 5. Issue tracker variants

**Linear.** Enable `bakjob-linear`. In `CLAUDE.md`, keep the template's
tracker section with the workspace, team, project and issue prefix filled
in. If no `mcp__linear__*` tools
are available in this session, tell the user to connect it:
`claude mcp add --transport http linear https://mcp.linear.app/mcp`, then
`/mcp` to log in.

**GitHub Issues.** Enable `bakjob-github`. In `CLAUDE.md`, keep the tracker
section with the repo as `owner/name`; states are the
labels `in progress` and `in review`, and an issue is Done when closed. If
the user approved it in the summary, create the labels:

```
gh label create "in progress" --color FBCA04 --description "Someone is working on it" -R OWNER/REPO
gh label create "in review" --color 0E8A16 --description "Merged, waiting for a human to verify" -R OWNER/REPO
```

**Simple flow (any tracker).** If Flow = Simple, replace the "test loop" and
"In Review loop" parts with: an issue closes when its PR merges; PRs use
`Closes #N` (GitHub) or the tracker's equivalent.

**No tracker.** Replace the whole "Issue tracker" section with:

```markdown
## Todos

There is no issue tracker. Open work lives in `DOCS/status/todo.md` as a
checklist, newest at the top. Add a line when work is discovered, tick it
when it is verified (not just merged), and delete ticked lines once a
progress entry records them.
```

and create `DOCS/status/todo.md` with a heading and an empty list.

**Other.** Keep the generic tracker section with the tool's names filled in,
no workflow plugin. Add "a workflow plugin for TOOL" to open questions.

## 6. .claude/settings.json

Add to `TARGET/.claude/settings.json` (step 4 creates it only in plugin
mode). Merge into what's there instead of replacing it. Build `permissions`
from Permissions:

- **Generous:** allow the package manager's install/build/test/lint/format
  commands, `git status`, `git diff`, `git log`, `git add`, `git commit`,
  `git checkout`, `git switch`, `git branch`, plus `git push` and
  `gh pr create` if Autonomy allows pushing.
- **Standard:** allow only the read-only and build/test commands.
- **Careful:** allow nothing extra.
- Always deny `Bash(git push --force:*)`, `Bash(git push -f:*)`,
  `Read(./.env)` and `Read(./.env.*)`.
- With the setup in its own repository: `permissions.additionalDirectories`
  lists each code repository's path (`../api`), so Claude can read and edit
  them from the setup folder, and the `.env` denies are repeated per
  repository (`Read(../api/.env)`, `Read(../api/.env.*)`).

If Formatter = Yes, add a hook that formats each file Claude edits (needs
`jq`; check `command -v jq` first and tell the user if it's missing):

```json
{
  "permissions": {
    "allow": ["Bash(pnpm test:*)", "Bash(pnpm lint:*)"],
    "deny": ["Bash(git push --force:*)", "Read(./.env)"]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write|MultiEdit",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r '.tool_input.file_path' | xargs -r pnpm exec prettier --write --ignore-unknown"
          }
        ]
      }
    ]
  }
}
```

Swap the formatter for the stack: `gdformat` (Godot, gdtoolkit), `dotnet
format` (Unity/C#), `cargo fmt` (Rust).

### Git guard

Only when `bakjob-core` is enabled and Branches is not "Straight to main".
Write `TARGET/.claude/git-guard.json`:

```json
{
  "protectedBranches": ["main"],
  "protectedPrefixes": [],
  "blockPrMerge": true
}
```

- `protectedBranches`: `main` plus the Integration branch if there is one,
  and any other long-lived branch the git workflow names (a `staging`
  branch, release branches as a `protectedPrefixes` entry such as
  `release/`).
- `blockPrMerge`: `true` when Merge = "Always me", otherwise `false`.
- `repos` (optional): per-repository overrides keyed by the repository's
  folder name, e.g. `{ "api": { "protectedBranches": ["main", "dev"] } }`.
  With the setup in its own repository, write one entry per code repository
  and set the top-level `protectedBranches` to what the setup repository
  needs (`[]` when Claude commits there straight to `main`).

`bakjob-core` ships the hook; in plugin mode nothing else is needed. In copy
mode, add it to `TARGET/.claude/settings.json` yourself:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|PowerShell",
        "hooks": [
          {
            "type": "command",
            "command": "if command -v node >/dev/null 2>&1; then node \"$CLAUDE_PROJECT_DIR/.claude/scripts/guard-git.js\"; fi",
            "timeout": 15
          }
        ]
      }
    ]
  }
}
```

The guard needs Node. Run `node --version`; if it fails, still write the
file, and tell the user the guard stays inactive until Node is installed
(the hook skips itself rather than erroring on every command).

In `CLAUDE.md`'s "Git workflow" section, add: "A hook enforces this
(`.claude/git-guard.json`). Never try to get around it; if it blocks
something that should be allowed, say so and change the file with the
user."

## 7. Git files

- `.gitignore` for the stack (node_modules, build output, `.env*`; Godot
  `.godot/`; Unity `Library/ Temp/ Obj/ Build/ Logs/ UserSettings/`; Rust
  `target/`; `.visual-check/` when `bakjob-web` is enabled). Merge with an
  existing one.
- If LFS = Yes: `.gitattributes` tracking the stack's binary asset types
  (images, audio, models, fonts). Check `git lfs version` first.
- With the setup in its own repository: `git init` in `TARGET` and a
  `.gitignore` with `.claude/settings.local.json`. Suggest a **private**
  remote: the vault describes the code and the people working on it. The
  stack's `.gitignore`, LFS and CI go into the code repositories only if the
  summary listed them there.
- If Host is set and there is no repo yet: `git init`. Creating a remote
  (`gh repo create`) only if the user approved it in the summary.
- If CI = GitHub Actions: `.github/workflows/ci.yml` running install, lint,
  typecheck, test and build from `running.md` on `pull_request`.
- First commit, in the commit language and style chosen, on the branch the
  git workflow says (main for the initial setup is fine). Push only if
  Autonomy allows it.
