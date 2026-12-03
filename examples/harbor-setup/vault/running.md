# Running Harbor Bookings

Two repositories next to this folder: `harbor-api` in Python 3.12 with
`uv`, `harbor-web` in Node 22 with npm. Every command
says which repository it runs in; run them from this folder.

## Setup

```
cd ../harbor-api && uv sync
cd ../harbor-web && npm ci
```

Local `.env` in each repository, from its `.env.example`. Locally:
`APP_ENV=development`, `EMAIL_MODE=log`, `JOBS_ENABLED=false`, payment
provider test keys only.

## Dev

```
cd ../harbor-api && uv run fastapi dev --port 4000   # http://127.0.0.1:4000
cd ../harbor-web && npm run dev     # http://127.0.0.1:5173
```

These are the developers' own servers. Never stop them; `try-locally` uses
its own ports.

## Build

```
cd ../harbor-web && npm run build
```

`harbor-api` has no build step.

## Test

### harbor-api

```
cd ../harbor-api && uv run pytest   # against a throwaway Postgres in Docker
```

Run the tests for the area a change touches before building, and note what
was already red.

### harbor-web

```
cd ../harbor-web && npm run check   # svelte-check and TypeScript
cd ../harbor-web && npm test        # Vitest for stores and helpers
```

No E2E tests yet; `visual-check` covers the pages a UI change touches.

## Lint and format

```
cd ../harbor-api && uv run ruff check && uv run ruff format
cd ../harbor-web && npm run lint && npm run format
```

## Smoke test

No smoke test yet.

## Isolated test environment

Used by `try-locally`. Not set up yet: needs a `demo` script in each
repository that starts against a throwaway Postgres container with seeded
made-up data. See open questions. Until then the rules in the skill apply
and the environment is assembled by hand:

- Ports: API 4100, web 5174. Open `http://127.0.0.1:5174`.
- Database: `docker run --rm -p 55432:5432 -e POSTGRES_PASSWORD=demo postgres:16`,
  then `cd ../harbor-api && uv run alembic upgrade head && uv run python -m app.seed_demo` with
  `DATABASE_URL` pointing at it.
- Start with an explicit environment, never `.env`: `EMAIL_MODE=log`,
  `JOBS_ENABLED=false`, `PAYMENTS_MODE=fake`, `ANALYTICS=off`.
- Test logins: in `harbor-api/app/seed_demo.py` (made-up owners and one
  harbor office user).
- Health check: `http://127.0.0.1:4100/health`.

## Deploy

`main` deploys both repositories to Fly.io through GitHub Actions in each
repository. Claude never deploys; merging `dev` into `main` is done by hand.
Rollback: `fly releases` and `fly deploy --image <previous>` per app.
Environment variable names are in each `.env.example`; values live in Fly
secrets.
