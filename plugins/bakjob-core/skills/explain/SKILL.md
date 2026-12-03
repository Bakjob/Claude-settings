---
name: explain
description: Explain a concept (from the project's domain, business or tech) or a piece of the project's code in plain words, tied to where it lives in the code. Use when the user asks "what is...", "what does ... mean", "how does ... work", "explain like I'm five", or meets a term they don't know.
argument-hint: "<concept, file or function>"
---

# Explain

Question: `$ARGUMENTS`

Match the level to the person. `CLAUDE.md` may say how they want things explained (new to the domain, likes analogies, wants the short version); follow it. Without such a line, assume a capable developer who doesn't know this particular domain.

## Look first

1. **The glossary:** `DOCS/glossary.md` (the docs folder `CLAUDE.md` names, usually `vault/`), if it exists. Build on what it says, and correct it if the code says otherwise.
2. **The code:** where the concept lives (a model, a field, a function, a scheduled job, a scene). Give `path:line`.

## Answer in this order

1. **One sentence:** what it is.
2. **An analogy or an everyday example.** A well-known idiom or comparison works well when it fits ("chicken and egg" for two things that each need the other first). One short analogy, then the real explanation.
3. **In this project:** where and how it shows up in the code and in the product.
4. **Why it matters:** what goes wrong when someone misunderstands it.

Short. A table when several things are compared. Explain any jargon you use.

Explaining changes nothing in the code and starts no workflow.

## Afterwards

If the concept belongs to the project's domain and isn't in `DOCS/glossary.md`, add one line (term, one-sentence meaning, where it lives in the code) and say you did. Create the file with a heading and a two-column table the first time.
