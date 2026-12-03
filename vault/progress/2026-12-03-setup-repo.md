# 2026-12-03: Setup in its own repository (#43)

## What changed

- Round 2 **Layout**: the setup lives in the project (default) or in its own
  repository next to the code. With the option: how Claude commits to the
  setup repository, and which code repositories it covers.
- Template "Repositories" section: path, role and base branch per
  repository, "start Claude here", `git -C`, an optional `map/` with
  `checked_against`.
- Generate: `additionalDirectories`, `.env` denies per repository, git guard
  `repos` entries, a private setup repository, nothing written into the code
  repositories unless the summary listed it.
- `git-checkpoint`, `test-all-branches`, `reviewer`, `security-reviewer`
  work per listed repository; `github-issues-workflow` always passes `-R`.
- doctor checks the layout and map freshness; feed can move a setup out of
  the code repository (or back).
- Decision 0011. Third example `examples/harbor-setup/`: a live two-person
  web app that also shows `bakjob-live`, the per-repository git guard and
  per-person sections.
- `bakjob-core` 0.3.1, `bakjob-github` 0.1.1, `bakjob-surdeg` 0.10.0.

## Why

The layout comes from a production project where it worked for months:
several code repositories, one place for the memory and the map, and code
repositories left clean for colleagues who don't use Claude.

## Left out (ideas)

A script that checks map files against their repositories' commits, and a
weekly scheduled check. Doctor counts commits past `checked_against` for
now.

## Verified

The example's `CLAUDE.md` was generated from the template by a script
following generate.md, with no placeholders left, then the git workflow
section was rewritten to the example's answers by hand. Plugins validate,
tests green.
