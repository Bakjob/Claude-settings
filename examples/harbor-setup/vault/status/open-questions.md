# Open questions

Things about Harbor Bookings that are not decided yet. Move an entry to
`decisions/` once it is settled, or delete it once it no longer matters.

- **Isolated test environment:** a `demo` script per repository (throwaway
  Postgres, seeded made-up data, side effects off), so `try-locally` doesn't
  have to assemble it by hand. See `running.md`.
- **Smoke test:** a scripted booking from calendar to fake payment, once the
  demo environment exists.
- **`security.md`:** no known weaknesses recorded yet; start one at the first
  security review.
- **Map:** which admin reports read which columns (`map/harbor-api.md`).
