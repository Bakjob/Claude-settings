# 0011: The setup can live in its own repository next to the code

**Status:** Active

**Decision:** Bootstrap asks where the setup lives (round 2, Layout). The
default stays in the project's own repository. The option puts `CLAUDE.md`,
`.claude/` and the vault in a separate repository next to the code
repositories. In that case `CLAUDE.md` gets a "Repositories" section. Skills
run git with `git -C <path>` per listed repository, and the git guard
protects each one through `repos` overrides.
`permissions.additionalDirectories` gives Claude access to the code.

**Why:** In a production project with several code repositories, this
layout worked well for months (#43). It gives one place for the
cross-repository memory and a map of how the repositories connect, and it
leaves the code repositories clean for colleagues who don't use Claude.
The notes stay private even when the code is a client's or public. The cost
is that Claude has to be started in the setup folder, so the section says
that first.

**Rules out:** Making the separate repository the default (a single-repo
project gains nothing from it). Also rules out writing bootstrap files into
the code repositories without listing them in the summary first.

**See also:** [0008](./0008-per-project-plugins-read-project-files.md).
