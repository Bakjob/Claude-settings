---
name: try-locally
description: Try the project for real (the real app, in a real browser or against the real API) with made-up data in a throwaway environment, without touching real or shared databases, real keys, outgoing email or payments, or the developer's own running servers. Use when the user wants to test or try a change, mock data, see a page with data in it, or verify something works "without changing the database".
argument-hint: "[pages or flows to check]"
---

# Try locally

To check: `$ARGUMENTS` (default: what the current change touches).

The setup comes from the `## Isolated test environment` section of
`DOCS/running.md` (the docs folder `CLAUDE.md` names, usually `vault/`): how to
start it, its ports, where the test data lives, the test logins, and what is
switched off. If the section is missing, work it out with the user using the
rules below, then write it there before you start, so the next session finds it.

## Rules

These are the point of the skill. Never bend them to make a test work.

- **A throwaway database only**: in memory, a temporary local instance, or a
  container started for this run. Refuse to start if the configured database
  isn't on this machine.
- **Never read the real `.env`.** Start with an explicit, minimal set of
  variables, so no real key can be in the process.
- **Side effects off:** outgoing email and SMS, payments, scheduled jobs,
  queues, webhooks to third parties, analytics and tracking.
- **Made-up data only.** Never a copy of real customers or users.
- **Own ports.** Never stop or reuse the developer's own servers; stop only
  what this skill started.
- **Open `127.0.0.1`, not `localhost`.** Cookies don't separate ports, so
  logging in on `localhost:<other port>` can log the user out of their own
  running app.
- **Don't change the project's code to make testing possible.** If something
  is missing, say so.

## 1. Check the state

- Which branch or worktree is checked out? Say it: that is the code being
  tested.
- Are the ports free? If an earlier run is still up, ask whether to stop it,
  or use other ports.

## 2. Make the test data cover the change

Read what the changed pages or routes use, and give the test data those
fields. Include what tends to break: empty lists, missing fields, very long
text, HTML in free text, and a user with the wrong role.

## 3. Start

Run the start commands from `running.md` in the background. Wait until the
health check it names answers. Read only error lines and the environment's
own log lines; startup logs can print configuration, so never repeat secrets
from them.

## 4. Check

- Open the pages or call the routes. With a browser tool or a short
  Playwright script (in a scratch folder, not the project), log in as the
  test users, and report console errors, failed requests, broken text such
  as `undefined` or `NaN`, and which hosts were called (a call to a real
  third party means a side effect wasn't switched off).
- Take screenshots and **look at them**: a script doesn't see wrong numbers
  or a broken layout.

## 5. Report

- The address and test login, if the user wants to try it themselves.
- What should be visible, as a short table to compare against.
- What was checked and what wasn't. Made-up data shows that logic and pages
  work, not that numbers are right for real users.
- Errors found, with "bug in the code" and "gap in the test data" kept apart.

Leave the environment running until the user is done. Then stop exactly what
you started, and check that the ports are free and no database process was
left behind.
