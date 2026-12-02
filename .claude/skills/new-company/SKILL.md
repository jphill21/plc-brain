---
name: new-company
description: Add a company (client, prospect, partner or affiliate) to the brain — creates its folder, company note, per-company CLAUDE.md, Contracts/ and Research/ — by interviewing the owner briefly. Use for "add a company", "new client", "new prospect", "set up <name>".
---

# New company

Read `CLAUDE.md` first.

1. **Check it doesn't already exist** in `10 Companies/` under a variant name.

2. **Ask, in one message** (multiple choice where possible):
   - Name and website.
   - Relationship: client / prospect / partner / affiliate / internal.
   - Stage (offer the vocabulary; `TBD` is fine).
   - What they do, and what we do for or with them — a sentence each.
   - Who's the contact, and how did they come to us?
   - Who owns it on our side?
   - The next action and when.
   - Any rule an agent must follow for this company (brand, compliance,
     things never to say). "None yet" is fine.

3. **Create** `10 Companies/<Name>/`:
   - `<Name>.md` from `99 Templates/Company.md`, filled with the answers in
     their words. Anything not answered stays empty or `TBD`.
   - `CLAUDE.md` from `99 Templates/Company CLAUDE.md`.
   - Empty `Contracts/` and `Research/` folders.
   - People named → `20 People/` from the Person template.

4. **Check for overlaps** with existing companies (shared people, same
   buyers, same market). Suggest any as `40 Connections/` notes with
   `status: idea` — ask before creating them.

5. If the venture's `CLAUDE.md` lists a linked repo that should run for this
   company (e.g. a prospecting engine), say so and point to it — don't
   scaffold it from here unless asked.

6. Log it in today's daily note and the company's Log.
