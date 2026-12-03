# Current status

Last updated: 2026-12-03

## What this repo is

A Claude Code marketplace, `bakjob`, published from
`Bakjob/Claude-settings` under the MIT license. See the root `README.md` for
how to install and use it.

## What's in it

Seven plugins under `plugins/` ([decision 0008](../decisions/0008-per-project-plugins-read-project-files.md)):

- **`bakjob-surdeg`** (0.10.0, installed per user): `bootstrap`, `feed`
  (change part of a setup later) and `doctor` (check a setup). Bootstrap has
  `SKILL.md` (flow), `questions.md` (13 interview rounds), `generate.md`
  (what each answer writes), `project-facts.md` (where the other plugins
  look things up), and its own templates `CLAUDE-template.md` and
  `vault-template/`.
- **`bakjob-core`** (0.3.1, per project): skills `git-checkpoint`,
  `vault-update`, `new-decision`, `smoke-test`, `test-all-branches`,
  `artifact-question-desk`, `explain`; agents `architect`, `reviewer`,
  `security-reviewer`, `test-runner`, `vault-scribe`,
  `smoke-test-runner`, `config-value-auditor`; hook: the git guard
  (`scripts/guard-git.js`, tests in `tests/`).
- **`bakjob-github`** (0.1.1, per project): `github-issues-workflow`.
- **`bakjob-linear`** (0.1.0, per project): `linear-dev-workflow`, kept
  concrete ([decision 0003](../decisions/0003-linear-stays-concrete.md)).
- **`bakjob-live`** (0.1.0, per project, when the project is live):
  skills `impact`, `try-locally`; the "Careful: this system already works"
  section of the template.
- **`bakjob-web`** (0.3.0, per project): skills `design-taste-frontend`
  (short `SKILL.md` + `references/`), `redesign-skill`,
  `content-page-family`, `static-site-deploy`, `web-deploy`, `visual-check`;
  agent `seo-a11y-auditor`.
- **`bakjob-game`** (0.2.0, per project): skills `engine-conventions`,
  `playtest`, `game-release`, `game-accessibility`; agent
  `performance-auditor`.

`examples/` holds three projects as bootstrap leaves them (a Godot game, an
Astro site, a live web app with the setup in its own repository), generated
by following `generate.md`.

No skill outside bootstrap's own templates has placeholders; they read
project values from the project's files. This repo enables `bakjob-github`
for itself in `.claude/settings.json`.

## Just finished

The setup can live in its own repository next to the code (#43,
[decision 0011](../decisions/0011-setup-can-live-next-to-the-code.md)), and a
third example, `harbor-setup`. See
[progress/2026-12-03-setup-repo.md](../progress/2026-12-03-setup-repo.md).

Before that: Working style choices and per-person sections in bootstrap (#41). See
[progress/2026-12-03-working-style.md](../progress/2026-12-03-working-style.md).

Before that: New plugin `bakjob-live` (#39). See
[progress/2026-12-03-live-plugin.md](../progress/2026-12-03-live-plugin.md).

Before that: The git guard hook in `bakjob-core` (#37). See
[progress/2026-12-03-git-guard.md](../progress/2026-12-03-git-guard.md).

Before that: `reviewer`, `security-reviewer` and `explain` in `bakjob-core`, plus the
"Review before reporting" section in the template (#35). See
[progress/2026-12-03-review-agents.md](../progress/2026-12-03-review-agents.md).

Before that: plugin install is the default again; copying skills and agents into the
project is the round 12 option (#32,
[decision 0010](../decisions/0010-plugin-install-is-the-default.md), which
supersedes 0009). See
[progress/2026-10-07-plugin-default-again.md](../progress/2026-10-07-plugin-default-again.md).

Before that, bootstrap got copy mode (#29, decision 0009).

Before that:

`doctor` (#24), `feed` (#25), `game-accessibility` (#26) and the two
example projects (#27). See
[progress/2026-10-06-doctor-feed-examples.md](../progress/2026-10-06-doctor-feed-examples.md).

## Waiting on

- #3, #4, #5 and #13 are `in review`: bootstrap hasn't been run on a real
  project yet. The new skills haven't run in a real project either.

See [open-questions.md](./open-questions.md) and [ideas/](../ideas/README.md).
