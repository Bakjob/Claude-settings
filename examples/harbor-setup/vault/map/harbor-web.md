---
checked_against: a71d04b
---

# harbor-web

SvelteKit, TypeScript. The public booking site and the harbor office's admin
pages.

## What it does

- `src/routes/(public)/`: start page, dock calendar, booking form, my
  bookings.
- `src/routes/admin/`: berths, bookings, refunds, reports.
- `src/lib/stores/`: session and booking state shared by many pages.
- `src/lib/api.ts`: every call to `harbor-api`.

## Connects to

- **Out:** `harbor-api` only.
- **In:** links in emails sent by `harbor-api`.

## What breaks elsewhere if it changes

- Page paths: links in emails already sent.
- Nothing else calls into it.
