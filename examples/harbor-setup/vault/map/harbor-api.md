---
checked_against: 3f9c2e1
---

# harbor-api

Node 22, Express, Postgres (Knex). The backend for bookings, berths,
payments, emails and nightly jobs.

## What it does

- `src/routes/`: REST routes for guests (`/bookings`, `/berths`) and the
  harbor office (`/admin/*`, behind `requireOffice`).
- `src/payments/`: checkout sessions, the provider webhook, refunds.
- `src/jobs/`: nightly reminders and releasing unpaid bookings.
- `src/emails/`: confirmation and receipt emails.

## Connects to

- **In:** `harbor-web` (all of it), the payment provider's webhook.
- **Out:** the payment provider, the email service.

## What breaks elsewhere if it changes

- A response field or route: `harbor-web` pages and stores (see the map
  README on template-string URLs).
- The bookings table: the nightly jobs and the admin reports.
- Email links: pages in `harbor-web`.

Not known yet: which admin reports read which columns.
