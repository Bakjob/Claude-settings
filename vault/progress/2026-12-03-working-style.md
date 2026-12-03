# 2026-12-03: Working style choices and per-person setup (#41)

## What changed

- Round 11: multi-select **Working style** (analogies for new terms, show
  key code changes in chat, no time estimates, short docs). Nothing is on
  unless picked.
- Template "Working style" section: the picks, plus one habit for everyone
  (read a vendor's docs before asking them).
- Round 2 **People** for teams: a per-person section with
  `git config user.name`, branch prefix and each person's own working style,
  which wins over shared rules. `feed` adds people without touching others'
  sections.
- Live projects: small support requests are solved directly.
- Examples got a Working style section and answer row. `bakjob-surdeg`
  0.9.0 (the status file had missed 0.8.0 from #39; fixed here).

## Why

Taken from a long-running project with two developers who work very
differently. Their habits were useful, but personal: offered as choices,
never defaults. "One shell command per code block" was left out: it
matters only in one client's UI.
