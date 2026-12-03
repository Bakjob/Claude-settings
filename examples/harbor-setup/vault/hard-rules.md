# Hard rules

- Code, comments, docs, commits, issues and PRs in English. The booking site
  and emails in Finnish, Swedish and English, through i18n keys, never
  hard-coded.
- Never use em dashes.
- Never commit to `dev` or `main` in `harbor-api` or `harbor-web`. Every
  change goes through a PR into `dev`; people merge, Claude doesn't. The git
  guard enforces it.
- Never read, print or quote `.env` files in any repository. Check only
  whether a key is set.
- Money is stored in euro cents as integers (`amount_cents`), never as floats.
- Every booking and payment query is scoped to the harbor and, for guests,
  to the logged-in owner. A route without that scope is a bug.
- Database changes go through Alembic migrations in `harbor-api/migrations/`, never
  by hand, and are backwards compatible with the code currently on `main`.
- Nothing that writes to the production database, sends email to real
  people or calls the payment provider's live API without asking first.
