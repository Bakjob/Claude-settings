# 2026-12-03: bakjob-live (#39)

## What changed

- New plugin `bakjob-live` 0.1.0 with skills `impact` (what breaks if X
  changes, read-only, place by place) and `try-locally` (a throwaway
  environment: temporary database, made-up data, no real `.env`, side
  effects off, own ports, `127.0.0.1` not `localhost`).
- Template section "Careful: this system already works": the list of
  changes that need a warning first, the structural-change warning, and
  "check whether the fix is already on the integration branch".
- Bootstrap: Live (round 2, only for existing code), Integration branch
  (round 6), Sensitive areas (round 11), the plugin in round 12. The git
  guard also protects the integration branch. `running.md` gets
  `## Isolated test environment`.
- `bakjob-surdeg` 0.8.0.

## Why a separate plugin

Generalized from a production project where these rules kept customers
safe while a new developer learned the system. A hobby game or a fresh site
doesn't need them, and everything in `bakjob-core` costs context in every
session of every project (decision 0008). Opt-in keeps that cost where the
value is.

## Left out

The original `try-locally` shipped scripts tied to one stack (seed data,
ports, a browser check). Here it's a pattern skill; the project's own
commands live in `running.md`.
