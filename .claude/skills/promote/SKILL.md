---
name: promote
description: Move something built in this brain (a skill, template, dashboard, rule, tool or lesson about how to work) into brain-engine so every venture gets it — stripping out anything specific to this venture first. Use for "promote this", "put this in the engine", "make this available to the other brains".
---

# Promote to the engine

The engine (`../brain-engine`) holds **method, never data**. Every other
venture's brain will install what you put there, including people who must
never see this venture's information. Treat this as publishing.

## 1. Identify what's being promoted

A skill folder, a template, a dashboard, a rule in `CLAUDE.md`, a tool, or a
lesson about how to do the work. If it's a change to an engine file already
installed here (`_engine/`, an engine skill, `99 Templates/`, `90 Dashboards/`),
diff it against the engine's copy in `../brain-engine/core/`.

## 2. Strip the venture out

Rewrite the general version so it contains none of:
- names of companies, people, products, programs, places or agencies from
  this brain (check against `10 Companies/`, `20 People/`, `15 Initiatives/`)
- emails, phone numbers, addresses, amounts, prices, dates of real events
- quotes from real people or documents
- this venture's name, brands, voice rules, or process notes

Replace them with roles the engine understands: "the owner", "the team",
"the venture's `CLAUDE.md`", "a linked repo", "the client". Venture-specific
settings stay here, in this brain's `CLAUDE.md` or its own notes.

Then search the general version for every company and person name in this
brain. Zero hits, or stop and fix it.

## 3. Show it and get approval

Show the owner: what goes to the engine (full text or diff), what stays here,
and the CHANGELOG line. Nothing is written to the engine without a yes.

## 4. Write it

- Put the file in the right place under `../brain-engine/core/`
  (`skills/<name>/`, `templates/`, `dashboards/`, `tools/`, or `RULES.md`).
  New skills also go in the RULES.md skills table.
- Bump `../brain-engine/VERSION` (patch for fixes, minor for new things) and
  add a dated line to `../brain-engine/CHANGELOG.md`.
- Commit in the engine: `git -C ../brain-engine commit -am "..."` (add new
  files first). Push when the owner approves.
- Run `update-engine` here so this brain's copy matches the engine.

## 5. Log it

Today's daily note: `- HH:MM — promoted <thing> to engine vX`.
