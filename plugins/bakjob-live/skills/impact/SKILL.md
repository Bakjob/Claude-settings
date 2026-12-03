---
name: impact
description: Answers "what breaks if I change X?" Finds every place that may use what is about to change (a function, a route, a field in a response, a data model field, a shared component, a config value, an environment variable, a scheduled job) and reads each one to decide whether it is really affected, with file and line. Read-only. Use before changing shared code, a public API, a data model or anything other code depends on, to fill in "Could affect" in a structural-change warning, or when someone asks who or what uses something.
argument-hint: "<what changes, e.g. the field totalPrice in the order response>"
---

# Impact: what breaks if I change X?

Change: `$ARGUMENTS`

A search narrows down where something *might* be used. Reading the code
decides whether it *is*. Both are needed: search alone gives false alarms,
and reading everything doesn't scale.

Read-only. Change no files and switch no branches.

## 1. Pin down what changes

Name it exactly: the function, the route path and method, the field name and
the model it belongs to, the component, the variable. Find the file that owns
it. Say if the change is a rename, a removal, a new required value, a changed
type or shape, or changed behaviour: each breaks different callers.

## 2. Where to look

Start with the project's own description of how its parts connect: the
"Repositories" section of `CLAUDE.md` if Claude works across several
repositories, and `DOCS/map/` or `DOCS/architecture/` if the docs folder has
one. Then search every place that could hold a caller:

| The change is to | Search |
|---|---|
| A function, class or module | Every import and call in the same codebase; re-exports |
| A route, or a field, shape or status code in a response | The frontends and other services that call that path (by path fragment, since URLs are often built from template strings) and where the field is read |
| A data model field or table | Every query, scheduled job, report, export and migration that names it; frontends that show it |
| A shared component or style | Every page or component that imports it |
| A config value or environment variable | Example env files, CI workflows, deploy and infrastructure config, every read of the name |
| A scheduled job, queue or webhook | What triggers it, what it writes, who reads that |

If the project has more than one long-lived branch that ships (a release
branch, a long-lived variant for one customer or platform), search there too without switching:
`git grep -n "<pattern>" origin/<branch> -- <path>`.

For many repositories or a wide search, hand the list above to a search
agent.

## 3. Read each hit

Open every candidate and decide whether the exact thing that changes is used
there, and how. A matching word isn't enough: a field with the same name on
another model is not the same field.

## 4. Report

One row per place:

| Place | Affected? | Why |
|---|---|---|
| `client/src/OrderList.tsx:42` | Affected | Reads `order.totalPrice`, which is renamed |
| `client/src/useOrders.ts:18` | Not affected | Fetches the list but never reads the field |
| `worker/receipts.py` | Unsure | Builds the URL dynamically at `:60` |

Then:

- **Not checked:** repositories, branches or places you didn't search, and why.
- **For the warning:** one or two sentences to paste under "Could affect".

## Caveats to keep in the answer

Connections through HTTP, URLs, forms, message queues and database
collections are found by text search, not by the dependency graph, and that is
where things get missed. If the answer looks suspiciously clean, search wider:
part of the path, or the field name alone.
