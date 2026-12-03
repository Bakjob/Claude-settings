# Bootstrap interview

Rounds run in this order. Each "Q" is one question with its short header;
options in brackets, recommended first. Conditional questions are marked
**if**. Every `AskUserQuestion` question automatically gets an "Other"
free-text option, so options here only list the common answers.

This catalogue is written in English. Ask in the language the user writes
in, translating questions and option labels as you go; the answer sheet and
[generate.md](generate.md) refer to the English labels below.

After each round, keep a running answer sheet. Later rounds use it to pick
which questions to ask and which option to recommend.

---

## Round 1: The project (plain message, free text)

Ask together, in one message:

- What is the project called?
- Describe it in one or two sentences (the elevator pitch for `CLAUDE.md`).
- Confirm the target folder (show the resolved path).

## Round 2: Kind of project

*Up to seven questions: ask Kind, Team, Phase and Layout in one call, then
the follow-ups that apply (Setup commits, Live, People) in a second.*

- **Q Kind:** What kind of project is it?
  [Website (content, marketing, portfolio) · Web app (login, data, backend) · Game · Other (CLI, library, tool)]
- **Q Team:** Who works in it?
  [Just me · Me + several parallel Claude sessions · Small team · Open source]
- **Q Phase:** Where does it start from?
  [Brand new · Prototype / game jam (fast, little process) · Existing code]

- **Q Layout:** Where should the Claude setup (`CLAUDE.md`, `.claude/`, the vault) live?
  [In the project's own repository · In its own repository, next to the code repositories]
  *Recommend "its own repository" when pre-flight finds sibling folders that
  are git repositories, when the project spans several repositories, or when
  the user mentions that others in the code repository don't use Claude, or
  that it is a client's or a public repository and the notes should stay
  private. Otherwise recommend the project's own repository.*
- **if Layout is "its own repository", Q Setup commits:** How should Claude handle commits to the setup repository itself?
  [Commit and push setup changes on its own, as they happen · Commit on its own, ask before pushing · Ask first]
  *Then, as a plain message: confirm the folder name for the setup
  (default `<project>-setup`, next to the code), and for each code
  repository pre-flight found (or the user names): its folder, one line on
  what it is, and its base branch.*
- **if Phase is "Existing code", Q Live:** Do real people or real data depend on it today?
  [Not yet · Yes: real users or real data · Yes, and money or records that must be right (payments, bookkeeping, health)]

- **if Team is "Small team" or "Open source", Q People:** Do the people in it work differently enough to need their own sections?
  [One shared working style · A section and branch prefix per person]
  *With "per person", ask as a plain message for each person's name, their
  `git config user.name`, what they work on, and their branch prefix
  (default: first name in lowercase ASCII). The person running bootstrap
  answers round 11's Working style for themselves.*

*"Prototype / game jam" lowers the recommended process level in every later
round (light vault, no tracker, straight to main allowed).*

*"Live" (either yes) recommends `bakjob-live` in round 12 and adds the
"Careful: this system already works" section to `CLAUDE.md`. The second
yes also recommends "Grill me" in round 11 and the full tracker loop.*

## Round 3: Stack

Skip any question pre-flight already answered from existing code; state the
detected answer instead.

- **if Website, Q Framework:** [Astro · Next.js (static export) · Vite + React · Plain HTML/CSS/JS]
- **if Web app, Q Framework:** [Next.js · SvelteKit · Vite + React + separate API · Other]
- **if Web app, Q Data:** [Postgres (e.g. Supabase/Neon) · SQLite · Firebase / hosted BaaS · No database yet]
- **if Game, Q Engine:** [Godot · Unity · Phaser / web game · Bevy / own engine]
- **if Game, Q Dimension:** [2D · 3D · Both]
- **if Game, Q Platform:** [PC (Steam / itch.io) · Web · Mobile · Console]
- **if any JS/TS stack, Q Package manager:** [pnpm · npm · bun]
- **if JS/TS stack, Q Typing:** [Strict TypeScript · TypeScript · JavaScript]
- **if Website, Q Page families:** Does the site have repeated page types (case studies, products, docs per API)? [Yes · No]

## Round 4: Languages

- **Q Code:** Language of code, identifiers and comments? [English · the user's language]
- **Q Docs:** Language of docs and the vault? [English · the user's language]
- **Q UI:** Language of user-facing text? [English · the user's language · Both (i18n from the start)]
- **Q Commits:** Language of commit messages, issues and PRs? [English · the user's language]

*"The user's language" means the language they write to Claude in, named
explicitly in the option (e.g. "Swedish"). If they write in English, offer
English plus "Other".*

## Round 5: Style

- **Q Chat:** What language should Claude talk to you in? [the user's language · English]
- **Q Em dashes:** Keep the "never use em dashes" rule? [Keep · Drop]
- **Q Code style:** [The template's clean code standard · Lighter (prototype)]

## Round 6: Version control

- **Q Host:** [GitHub · GitLab · Local git only · No git yet]
- **Q Branches:** [Feature branch + PR for everything but trivial fixes · Straight to main · Feature branch without PR (merge locally)]
- **if branches and Live, Q Integration branch:** Do changes collect on a branch (e.g. `dev`) before they are released from `main`?
  [No, PRs go straight to main · Yes (name it)]
- **Q Merge:** Who merges? [Always me · Claude may merge when everything is green]
- **Q Autonomy:** What may Claude do on its own once a change is verified?
  [Commit, push and open the PR without asking · Commit on its own, ask before pushing · Ask before every commit]

## Round 7: Commits and PRs

- **Q Commit style:** [Free but clear (what and why) · Conventional Commits · Gitmoji]
- **Q PR titles:** [Gitmoji + issue ID · Issue ID only · No convention]
- **if Game or heavy assets, Q LFS:** Use Git LFS for binary assets? [Yes · No]
- **if Team is not "Just me", Q Test branch:** Want a disposable branch that combines every open PR for testing? [Yes · No]

## Round 8: Issue tracking

- **Q Tracker:** [GitHub Issues · Linear · No tracker (todo list in the vault) · Other (Jira, Trello …)]
  *Recommend GitHub Issues when Host is GitHub, Linear if the user mentions
  using it, "No tracker" for prototypes.*
- **if a tracker, Q Flow:** [Full loop: Done = verified by a human (In Review with a checklist) · Simple: the issue closes on merge]
- **if a tracker, Q Scope:** What gets an issue? [All work (features, bugs, improvements) · Only bigger things · Only bugs]
- **if a tracker, Q Checklist:** Where does the manual test checklist go? [On the issue · In the PR description]

Then, as a plain message, the identifiers the chosen tracker needs:

- **Linear:** workspace slug, team, project, issue prefix (e.g. `GAME`).
  Also check whether Linear MCP tools are available in this session.
- **GitHub Issues:** confirm `owner/repo` (read it from `git remote -v` if
  there is one); ask before creating the workflow labels.
- **Other:** tool name, and how Claude should reach it (MCP, CLI, or not at
  all).

## Round 9: Quality

- **Q Tests:** [Unit + E2E · Unit only · Build + lint + typecheck only · Nothing yet]
- **if tests, Q Test framework:** recommend per stack (Vitest + Playwright for
  web, GUT or gdUnit4 for Godot, Unity Test Framework for Unity, Vitest for
  Phaser, `cargo test` for Bevy) and offer the runner-up as the second option.
- **Q Formatter:** Run the formatter automatically after every edit Claude makes (hook)? [Yes · No]
- **Q CI:** [GitHub Actions on every PR · No CI yet]
- **Q Smoke test:** Is there (or will there soon be) a quick "does it still run" check? [Yes, describe the command · Not yet]
- **if Game, Q Performance:** Target frame rate on the main platform?
  [60 FPS on a mid-range PC · 30 FPS on mobile · 120+ FPS (fast-paced) · Not decided yet]
- **if Game, Q Accessibility:** Which accessibility tier should the game aim for? (Game Accessibility Guidelines)
  [Basic: remapping, subtitles, no color-only info, effect toggles · Intermediate · Advanced · Decide later]
- **if Game or Web app, Q Config file:** Keep every tunable value (durations, thresholds, costs, limits) in one config file?
  [Yes, at the path you suggest for the stack · No]
  *Suggest a path per stack, e.g. `src/config.ts`, a Godot autoload
  `scripts/config.gd`, a Unity ScriptableObject.*

## Round 10: Docs and memory

- **Q Vault:** [Full: decisions + progress + status · Light: status + decisions only · None]
- **if vault, Q Folder:** [vault/ · docs/]
- **if vault, Q Extra folders (multiSelect):**
  [game-design/ · design/ (UI, brand) · content/ · architecture/ · map/ (one file per code repository)]
  *Pre-recommend game-design/ for Game, design/ for Website, map/ when the
  setup lives in its own repository next to more than one code repository.*
- **if vault, Q Obsidian:** Open the vault in Obsidian? [Yes · No]

## Round 11: How Claude works

- **Q Push back:** How hard should Claude question requests?
  [Grill me: question anything that tears up working systems · Flag clear problems · Build what I say]
- **Q Working style (multiSelect):** Anything Claude should do in this project? Pick none, some or all.
  [Explain new terms with an analogy first (I'm new to this domain) · Show the key code changes in chat after editing · Never give time estimates · Keep docs short (fragments, no filler)]
- **Q Question format:** Bigger question rounds later on?
  [Question desk artifact (artifact-question-desk) · In the terminal]
- **Q Permissions:** [Generous: build, test, lint, git (except push --force) without asking · Standard · Careful: ask for anything that writes]
- **Q Deploy:**
  web: [Vercel / Netlify / Cloudflare Pages · Static FTP hosting · Own server / container · Not yet];
  game: [itch.io · Steam · Web (static hosting) · Not yet]
- **if Website or public Web app, Q Quality bar:** [Lighthouse 90+ and WCAG 2.2 AA · Stricter (95+, AAA where practical) · Not yet]

- **if Live, Q Sensitive areas (multiSelect):** What should Claude never touch without a warning first?
  [Login and permissions · Payments and billing · Scheduled jobs and outgoing email or messages · Integrations with other systems]
  *Pre-select what pre-flight found in the code (an auth folder, a payment
  SDK, a cron setup).*

If a deploy target was chosen, ask as a plain message for the domain and
anything the host needs (FTP target folder, project name on the platform).

If Live, confirm as a plain message which shared code counts as "used in
many places" (pre-flight proposes it: middleware, auth, utils, config,
global state, shared components), and how to start the app with a throwaway
database for `try-locally` if the user knows (else it becomes an open
question).

## Round 12: Plugins

The everyday skills and agents are grouped into plugins in the library's
`plugins/` folder. Build a proposal from the answer sheet, show it as a
table (plugin, what it brings, why it fits), and ask
[Go with the proposal · Adjust (say what to add or remove)].

| Plugin | Brings | Recommend when |
|---|---|---|
| `bakjob-core` | `git-checkpoint`, `vault-update`, `new-decision`, `smoke-test`, `test-all-branches`, `artifact-question-desk`, `explain`; agents `architect`, `reviewer`, `security-reviewer`, `test-runner`, `vault-scribe`, `smoke-test-runner`, `config-value-auditor`; a git guard hook | almost always; skip only for a throwaway prototype with no git and no vault |
| `bakjob-github` | `github-issues-workflow` | Tracker = GitHub Issues |
| `bakjob-linear` | `linear-dev-workflow` | Tracker = Linear |
| `bakjob-game` | `engine-conventions`, `playtest`, `game-release`, `game-accessibility`; agent `performance-auditor` | Game |
| `bakjob-live` | `impact`, `try-locally` | Live is yes |
| `bakjob-web` | `design-taste-frontend`, `redesign-skill`, `content-page-family`, `static-site-deploy`, `web-deploy`, `visual-check`; agent `seo-a11y-auditor` | Website or Web app |

Only the accepted plugins go into the project, so a game project never gets
the web tools (and a website never gets the game ones). Facts a plugin needs
that can't be known yet (a smoke test command before there is code) are not
invented: they go into the vault's open questions, and the skill asks for
them the first time it's used.

- **Q Install mode:** How should the skills and agents get into the project?
  [Install as plugins: shared across projects and updated by Claude Code
  (Recommended) · Copy into the project: everything lives under `.claude/`,
  nothing outside the folder, updates only when you refresh the copies with
  `feed`]

Skip this question when the library was pasted into the target (pasted mode)
or Claude Code has no `claude plugin` command: the answer is Copy.

## Round 13: Summary

See step 3 in [SKILL.md](SKILL.md).
