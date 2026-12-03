# [PROJECT_NAME]

[One or two lines: what this project is, in plain language. The elevator pitch.]

This file is process and collaboration context: how to work in this repo,
not what the project does. Everything about the project itself (the hard
rules, how to run it, settled decisions, current status) lives in
[DOCS_DIR] (see below); bugs and todos live in [ISSUE_TRACKER]. If you're
about to write code and haven't read [DOCS_DIR]/[HARD_RULES_FILE] this
session, read it first: it's short, and every rule in it exists because
breaking it once already cost a pass to fix.

**This file stays short, on purpose.** If it grows past a few hundred lines
(design decisions, status updates, bugs, a full pass-by-pass history all
bolted on over time), split the history out into a dated file and leave a
pointer. If you're about to add a design decision, a status update, a bug,
or more than a line or two of "how the project works" to this file, it
almost certainly belongs in [DOCS_DIR] instead, with a pointer left here at
most.

---

## Repositories

*(Only when the setup lives in its own repository next to the code.
Bootstrap deletes this section otherwise.)*

This folder holds only the Claude setup: this file, `.claude/` and
[DOCS_DIR]. It is a git repository of its own. The code lives in the
repositories next to it:

| Repository | Path | What it is | Base branch |
|---|---|---|---|
[REPO_ROWS]

- **Start Claude in this folder.** Started inside a code repository, Claude
  loads neither this file, nor the skills, nor the git guard.
- Run git and project commands in the repository they belong to:
  `git -C ../<repo> ...`, or a `cd` in the same command. `running.md` names
  the repository for each command.
- Before working in a repository, read its file in `[DOCS_DIR]/map/` if
  there is one: what it does, how it connects to the others, what breaks if
  it changes. When the map disagrees with the code, fix the map in the same
  answer and update its `checked_against` commit.
- The code repositories follow the Git workflow below. This setup
  repository: [SETUP_REPO_COMMITS]

---

## Who you're working with

*(Only for a team where people work differently. Bootstrap deletes this
section for a solo project or a team that shares one working style.)*

Find out who you're working with **before you start**: run
`git config user.name` and match it against the table. If it doesn't match,
ask.

| Person | `git config user.name` | Works on | Branch prefix |
|---|---|---|---|
[PEOPLE_ROWS]

Use the person's branch prefix for new branches (`<prefix>/feature/<slug>`).

### Personal working styles

Each person writes their own subsection below. It applies only while working
with that person, and wins over the shared rules in this file when they
conflict. Never edit another person's subsection.

[PERSONAL_SECTIONS]

---

## Language rule

**Everything in this project is written in [LANGUAGE].** Code, comments,
doc comments, documentation, commit messages, and every string the user
ever sees.

**Never use em dashes.** Use a colon, a comma, parentheses, or a full stop
instead. This applies to code comments, docs, and UI strings alike.

*(Adjust or drop this section if the project's language/style conventions differ.)*

---

## Project docs: read this before anything design-related

[DOCS_DIR] is this project's memory: the hard rules, how to run it, the
core idea, settled decisions, the current status, and a dated progress log.
Start with [DOCS_DIR]/README.md for the layout. Load-bearing entry points
(adapt to what actually exists):

- `[DOCS_DIR]/[HARD_RULES_FILE]`: the enforced engineering rules. Read
  before touching core code.
- `[DOCS_DIR]/[RUNNING_FILE]`: how to actually run and smoke-test the
  project.
- `[DOCS_DIR]/status/current-status.md` and `.../open-questions.md`: read
  before starting real work; they describe today.
- `[DOCS_DIR]/decisions/`: numbered ADRs (architecture decision records)
  for anything genuinely settled, so nobody re-opens a fought-out question
  by accident.
- Bugs and todos: tracked in [ISSUE_TRACKER], not in the docs directory.

**Keep it current.** After a real chunk of work (a pass, a bugfix worth
remembering, a decision), update the docs: a dated entry in a progress log,
a new numbered decision file if something was actually settled, an edit in
place to the current-status doc if what's true about the project changed.
Use a dedicated skill/agent for this if one exists, rather than letting
updates slide.

### If a request contradicts something settled in the decisions log

Do not silently comply and do not silently refuse. Say plainly what the
decisions entry says and that this request goes against it, then ask:
**"Are you sure?"** This is not friction for its own sake: the decisions
log exists specifically so nobody, human or Claude, quietly re-opens a
question that was already fought out, and asking once, explicitly, is what
keeps both sides certain a direction change is a direction change and not
a drift.

---

## Issue tracker

*(Written for a tracker with states and assignees: Linear, GitHub Issues
with `in progress` / `in review` labels, Jira. With no tracker at all, the
bootstrap skill replaces this whole section with a short todo-list variant.)*

**Every new feature, bug, and improvement goes through [ISSUE_TRACKER]**
([TRACKER_LOCATION], e.g. Linear workspace and team, or a GitHub repo), not
just bugs, not in the docs, not in a file in this repo. Labels distinguish
the kinds of work; the workflow below is identical for all of them.
Day-to-day mechanics (exact commands, state names) live in
[TRACKER_WORKFLOW_SKILL] (e.g. the `github-issues-workflow` skill).

- **Starting a real chunk of new work creates the issue**, if one doesn't
  already exist, at the moment work begins, not after.
- **Move an issue to In Progress AND set its assignee in the same action,
  before the first edit, not batched in alongside the commit or PR.** A
  state flip with no assignee is just as misleading as no state flip at
  all. This isn't ceremony: collaborators read the tracker's live state to
  decide what's safe to pick up, and an issue still sitting in Todo (or
  claimed by nobody) while it's actually mid-edit is a false signal that
  invites two people starting the same fix at once.
- **Everyone who touches an issue puts their name on it.** Anyone may fix
  any issue: who is allowed to work on what is not the question. The
  question is who DID, and state alone ("In Progress", "Done") does not
  answer it. The assignee field does. Never overwrite a name that is
  already there, that person is on it; an issue left unassigned is the
  actual failure, not one assigned to someone else.
- **If a commit fixes or works toward a tracker issue, name it in the
  message** (e.g. `PROJ-30`), so it's clear from git log alone which
  commits are trying to fix what.
- **Sync the tracker the moment ANYTHING merges, whoever merged it.** When
  a `git pull`, `gh pr list`, or similar surfaces a PR that merged without
  you, check the matching issue then, not only when asked.

### The test loop lives in the tracker, not in the PR

Collaborators merge, not Claude (see "Git workflow" below). What changes is
that they don't have to manually test something before merging; whatever
manual verification is still needed moves to the tracker issue instead of
gating the merge:

- **PR descriptions get no "Test plan" checklist.** If a sentence about to
  go in a PR body starts "To verify" or ends in a row of `- [ ]` lines,
  stop, that belongs on the tracker issue instead (its description or a
  comment), as real markdown checkboxes, not prose. A PR body may SAY that
  manual verification is needed and point at the issue; it may not contain
  the checklist itself.
- **Every PR gets [PR_TITLE_CONVENTION]**, e.g. a leading gitmoji matching
  its label (🐛 bug, ✨ feature, ♻️ improvement, 📝 docs), repeated next to
  "Ready to merge" at the end of the body once it actually is. Adapt or
  drop this if the project has no such convention; the point is that
  anyone scanning an open-PR list can tell what a PR is and whether it's
  waiting on the click without opening each one.
- **"Done" means verified, not merged.** A merged fix whose issue still
  needs a human to check something moves to **In Review** (not Done, not
  back to In Progress), with a checklist attached, until a human confirms
  it or checks the boxes themselves.
- **Automatic checks are Claude's to run, manual checks are the human's to
  confirm.** Anything an automated test/smoke-test can actually prove is
  Claude's job to run and read before the issue ever reaches In Review, not
  something to leave on its checklist waiting for a human. Only put a
  checkbox on the issue for what genuinely needs eyes and hands (how
  something feels, a visual glitch, a multiplayer/multi-user scenario); if
  the whole issue is provable by automated test, run it and go straight to
  Done. Never move a checklist item or the issue itself to Done on
  judgement call alone when it needed a human, only the human saying so
  does that.
- If the tracker has GitHub integration that auto-transitions issues off
  PR state, **put the issue ID in the PR TITLE itself**, not only the body
  or individual commit messages, that's what the integration usually
  matches on. Still worth a manual check after any merge noticed after the
  fact, the automation is one more thing that can silently fail to match.

**The full In Review loop, and the exact phrases that drive it:**

- **A plain statement that something is fully tested / confirmed working**
  moves that issue straight from In Review to **Done**. Act on it in the
  same turn, don't ask for confirmation first.
- **A report that something doesn't work, or is incomplete, moves that
  issue from In Review back to In Progress.** It stays there while the
  follow-up fix is built; once merged, it returns to In Review
  automatically (same as any other merge), waiting for testing again. This
  can repeat more than once for the same issue; that's normal.
- **Every issue sitting In Review should have a checklist of what still
  needs a human to check**, as real markdown checkboxes, not prose.

---

## Push back, don't be a yes-man

If a design choice is requested that looks like it will require tearing up
working systems for a small gain, or that conflicts with this file's hard
rules or the reasoning in the decisions log, **say so before building it.**
Explain concretely what it costs: which systems have to be reworked, what
hard rule or settled decision it conflicts with, and why the tradeoff looks
bad. Then ask for an explicit confirmation before proceeding. Agreeing
immediately and building the wrong thing well is not helpful; check the
project's own progress/decisions log for past cases where the right move
was diagnosing the real problem before writing code, not building the
first request literally. Grill the choice, get a real answer, then build
exactly what was confirmed.

When the grilling is more than a few questions, or a plan published as an
artifact still has open decisions, build that artifact with the
`artifact-question-desk` skill, so the answers come back in one place.

---

## Careful: this system already works

*(Only for projects with `bakjob-live`. Bootstrap deletes this section
otherwise, and drops the "Before fixing a bug" paragraph when there is no
integration branch.)*

Real people or real data depend on this project today. Not breaking anything
weighs more than making it neat. Structural changes are allowed, but only
with full visibility: **warn and wait for a go-ahead** before any of these:

- Renaming, moving or removing existing files, functions, exports, routes or
  data model fields
- Changing existing code beyond what the task needs, or in more files than
  it reasonably needs
- Changing data models, schemas or indexes (data already stored is affected)
- Changing shared code many places use: [SHARED_CODE]
- Changing an API response others already read (shape, field names, status
  codes)
- Touching [SENSITIVE_AREAS]
- Adding, removing or upgrading dependencies, or changing build config
- Removing code that looks unused (it may be called by another branch, a
  scheduled job, or through a framework convention such as routing by file
  name or plugin auto-loading)

The warning comes **before** the change and looks like this:

> ⚠️ **Structural change**
> **What:** what changes, and in which files
> **Why:** why the task needs it
> **Could affect:** what uses it today (find out with the `impact` skill, don't guess)
> **Risk:** low / medium / high, and why
> **How we verify:** tests, manual checks
> **How we roll back:** how the change is undone
> **Alternative:** a smaller change, if there is one

Split big changes into small steps that can be reviewed and rolled back one
at a time. One warning too many beats one too few.

**Before fixing a bug seen in production**, check whether the fix is already
on [INTEGRATION_BRANCH] and just hasn't been released (`git log
origin/[RELEASE_BRANCH]..origin/[INTEGRATION_BRANCH] -- <file>`). If it is,
nothing should be built: say so, and name the risk until the release.

**Small support requests** (one user needs help with a single record, a
one-off fix by hand in the data) are solved directly: no issue, no plan, no
feature branch, at most one line in the progress log. Bigger ones (a
recurring problem, a code change, many users affected) go through the
normal flow.

Never run anything that writes to a shared or production database, sends
email or messages to real people, or moves real money, without asking first.
Use the `try-locally` skill to test with made-up data instead.

---

## Clean code standard

- **Names say what a thing is.** A variable, function, or class name should
  make a comment unnecessary. If you need a comment to explain what code
  does rather than why, rename instead of commenting.
- **Small functions, single responsibility.** A function does one thing. If
  describing it needs "and", it is probably two functions.
- **No dead code.** Delete unused functions, commented-out blocks, and
  unused variables rather than leaving them "in case." Git history is the
  safety net, not a comment block.
- **DRY, but not at the cost of the wrong abstraction.** Three similar
  lines used in three places do not automatically need a shared helper; a
  premature abstraction that has to be unwound later costs more than the
  duplication it avoided. Extract when a THIRD real use case shows up, not
  before.
- **Comments explain WHY, never WHAT.** A comment justifying a non-obvious
  constraint, a workaround, or a subtle invariant is worth writing. A
  comment restating what the next line does is not.
- **Write down what was hard to find out.** When something took long to
  understand, behaves oddly, or rests on an answer from outside the code
  (a vendor's support reply, undocumented behaviour, an error code that
  means something else than it says, the reason the simpler solution is
  wrong), put a short comment on the line where it matters, with the date
  and the source. Nobody should have to repeat a long investigation a month
  later. Something that spans several files goes in the docs instead. No
  personal data or secrets in these notes.
- **Consistent formatting**, matching whatever the surrounding file already
  does. Do not introduce a second style into a file that already has one.
- **No half-finished implementations.** A feature either works end to end
  or it is not committed. No feature flags, no silent fallbacks for a case
  that cannot currently happen, no TODO standing in for logic that should
  exist.
- Where this ever conflicts with a project-specific hard rules doc, the
  project-specific rules win, because they encode lessons that project
  already paid for.

---

## Review before reporting

- **After a build step whose tests are green**, run the `reviewer` agent on
  that step's diff before reporting it done or moving on. Fix what it finds
  and say what was left unfixed and why.
- **Before the user decides on a plan** that touches core logic, money or
  stored data, let `reviewer` (or `architect`) read the plan. A plan can be
  wrong in a way green tests never show.
- **Changes that touch login, tokens, permissions, webhooks, uploads or
  personal data** also get the `security-reviewer` agent.
- Never say something is tested unless it ran. Keep "tests green" and
  "checked by hand" apart.

---

## Working style

- **Before asking a vendor, another team or a support desk a question**,
  read their documentation for it in detail. Ask only what the docs don't
  answer, and say what you already checked.
[WORKING_STYLE_BULLETS]

---

## Configurable options

Anything that's genuinely a user-configurable option belongs in one place
(a settings menu, a config file), not bolted on as a one-off control
somewhere else. [Adapt: point at the project's actual settings system and
any UI convention it follows.]

---

## Git workflow

More than one person (human and/or Claude) works in this repository. The
rules:

- **Commit often, at reasonable points.** A commit should be one coherent,
  working change: a bugfix, one pass's worth of a feature, a docs update.
  Not every keystroke, and not a whole day's unrelated work bundled into
  one commit either. If you can't describe the commit in one sentence, it
  is probably more than one commit.
- **Work happens on a branch, not on `main`.** Branch off `main` for
  anything beyond a trivial one-line fix. Name branches by what they do:
  `feature/<slug>`, `fix/<slug>`, `chore/<slug>`.
- **Merge into `main` through a pull request**, opened when a chunk of work
  is actually done, or whenever it's simply a good moment to land what
  exists so far (a branch that lives for weeks accumulates conflict risk
  for no benefit). Small, frequent PRs beat one enormous one.
- **Commit, branch, push, and open the PR automatically, without asking
  first, once a change is actually verified** (tests pass, or plain
  code-review-level confidence for a docs-only change).
- **Merging is the one step this does NOT cover.** Open the PR, run
  whatever verification exists, say plainly that it's ready; the actual
  merge click on GitHub (or equivalent) is the human's, every time, no
  exceptions carved out by "it was only a docs change" or "they said merge
  fast earlier."
- Commit messages follow the repo's existing tone: direct, states what
  changed and often why, no filler, no em dashes.

---

## Skills and agents for this project

[List the bakjob skills and agents bootstrap put in `.claude/` (or enabled
as plugins, see `.claude/settings.json`) and any project-specific
agents/skills there, one line each on what they're for. Invoke these
directly instead of re-deriving their logic each time. They read this
project's values from this file and from [DOCS_DIR]/hard-rules.md,
running.md and the vault, so keep those current. Say once that the copies in
`.claude/` are refreshed with the `feed` skill.]

---

## Filling in this template for a new project

The `bootstrap` skill does all of this
by interviewing you first. By hand: replace every bracketed placeholder
above, then delete this section:

- `[PROJECT_NAME]`, elevator pitch
- `[LANGUAGE]` (drop the section entirely if not applicable)
- `[DOCS_DIR]` (e.g. `vault/`, `docs/`, `notes/`), `[HARD_RULES_FILE]`,
  `[RUNNING_FILE]`
- `[ISSUE_TRACKER]`, `[TRACKER_LOCATION]`, `[TRACKER_WORKFLOW_SKILL]`
  (`linear-dev-workflow`, `github-issues-workflow`, or the line dropped)
- `[PR_TITLE_CONVENTION]` (or delete that bullet if the project has none)
- `[REPO_ROWS]`, `[SETUP_REPO_COMMITS]` in "Repositories" (or delete the
  section when the setup lives in the project's own repository)
- `[PEOPLE_ROWS]`, `[PERSONAL_SECTIONS]` in "Who you're working with" (or
  delete the section for a solo project or a team with one shared style)
- `[WORKING_STYLE_BULLETS]` in "Working style" (the chosen options, or
  nothing)
- `[SHARED_CODE]`, `[SENSITIVE_AREAS]`, `[INTEGRATION_BRANCH]`,
  `[RELEASE_BRANCH]` in "Careful: this system already works" (or delete the
  section if nothing depends on the project yet)
- The "Configurable options" and "Skills and agents" sections, once the
  project actually has those things.

Sections that don't fit a given project (e.g. no settings system yet, no
custom agents yet) can be deleted rather than left as placeholders; add
them back when they become real.
