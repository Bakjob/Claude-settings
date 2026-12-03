# 2026-12-03: Bootstrap

Set up with `bakjob-surdeg`'s bootstrap. These are the answers the setup was
generated from; later `*-feed.md` entries record changes.

| Round | Question | Answer |
|---|---|---|
| 1 | Name | Harbor Bookings |
| 1 | Pitch | Online bookings for a small marina: guest-dock nights and seasonal berths, paid by card |
| 2 | Kind / Team / Phase | Web app · Small team · Existing code |
| 2 | Layout / Setup commits | In its own repository, next to the code (`harbor-setup`) · Commit and push setup changes on its own |
| 2 | Repositories | `harbor-api` (backend, base `dev`) · `harbor-web` (site and admin, base `dev`) |
| 2 | Live / People | Yes, and money · A section and branch prefix per person (Alex, Sam) |
| 3 | Framework / Data / Package manager / Typing | Detected: FastAPI + SvelteKit · Postgres · uv and npm · Python with type hints, TypeScript |
| 4 | Code / Docs / UI / Commits | English · English · Finnish, Swedish and English (i18n) · English |
| 5 | Chat / Em dashes / Code style | The user's language · Keep · The template's clean code standard |
| 6 | Host / Branches / Integration branch / Merge / Autonomy | GitHub · Feature branch + PR · Yes, `dev` · Always me · Commit, push and open the PR without asking |
| 7 | Commit style / PR titles / Test branch | Conventional Commits · Gitmoji + issue ID · No |
| 8 | Tracker / Flow / Scope / Checklist | GitHub Issues (`example/harbor-api`) · Full loop · All work · On the issue |
| 9 | Tests / Formatter / CI / Smoke | Unit only (pytest, Vitest) · No · Existing GitHub Actions in each repository · Not yet |
| 10 | Vault / Folder / Extra / Obsidian | Full · vault/ · map/ · No |
| 11 | Push back / Working style / Questions / Permissions | Grill me · Alex: analogies, show key code changes · In the terminal · Standard |
| 11 | Sensitive areas / Deploy / Quality bar | Login and permissions, payments, jobs and email, integrations · Own server / container (Fly.io) · Lighthouse 90+ and WCAG 2.2 AA |
| 12 | Plugins / Install mode | `bakjob-core`, `bakjob-github`, `bakjob-live`, `bakjob-web` · Plugins |

Nothing was written into `harbor-api` or `harbor-web`.
