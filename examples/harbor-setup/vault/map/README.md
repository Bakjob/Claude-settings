# Map of the code repositories

One file per repository, each with `checked_against`: the commit on its base
branch the file was last checked against. When code and map disagree, the
code wins: fix the file and move `checked_against`.

| Repository | File |
|---|---|
| `harbor-api` | [harbor-api.md](harbor-api.md) |
| `harbor-web` | [harbor-web.md](harbor-web.md) |

## Connections that are easy to miss

- `harbor-web` builds API URLs from template strings (`/bookings/${id}/refund`).
  Search for a path fragment, not the whole path, before changing a route.
- The confirmation and receipt emails are rendered in `harbor-api`, but
  their links point at pages in `harbor-web`. Renaming a page breaks emails
  already sent.
- The payment provider calls `harbor-api`'s webhook; nothing in
  `harbor-web` is involved, but the booking page polls the result.
