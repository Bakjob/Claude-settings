# 2026-12-03: Reviewer, security reviewer and explain in bakjob-core (#35)

Lessons from a long-running production project, generalized.

## What changed

- `bakjob-core` agents `reviewer` (diff or plan against the project's own
  hard rules and decisions) and `security-reviewer` (login, tokens,
  permissions, webhooks, uploads, personal data; reads an optional
  `DOCS/security.md`).
- `bakjob-core` skill `explain`: one sentence, an analogy, where it lives in
  the code, why it matters. Keeps an optional `DOCS/glossary.md`.
- `CLAUDE-template.md`: a "Review before reporting" section (reviewer after
  each green build step, on plans touching logic, money or data, security
  reviewer when relevant) and a clean-code bullet on writing down what was
  hard to find out. `generate.md` says when to drop the security bullet.
- `project-facts.md`: base branch, explanation preference, `security.md`,
  `glossary.md`.
- Examples, README, round 12 table updated. `bakjob-core` 0.1.1 -> 0.2.0,
  `bakjob-surdeg` 0.6.0 -> 0.6.1.

## Why

In that project the reviewer once found a flaw in the plan itself that green
tests would never have caught, which is why plans get reviewed too, not only
diffs.

## Left out on purpose

A skill that reviews a PR from its link: Claude Code now ships
`/code-review`, so a copy would be a worse duplicate.
