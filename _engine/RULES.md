# Brain rules (engine)

These rules come from `brain-engine` and are the same in every venture's brain.
The brain's own `CLAUDE.md` imports this file and adds what's specific to the
venture: who the **owner** and **team** are, brands to keep separate, linked
repos, the venture's own processes and voice. Where the venture's `CLAUDE.md`
is stricter, it wins.

Don't edit this file inside a brain. Change it in `brain-engine` (the
`promote` skill does this) and run `update-engine`.

## Layout

| Folder | Holds | One note per |
|---|---|---|
| `00 Inbox/` | **The one front door.** Anything new, dropped in as-is: meeting notes, contracts, research, decks, brain dumps. Processed brain dumps go to `00 Inbox/_processed/` | upload |
| `10 Companies/<Name>/` | One folder per company: `<Name>.md`, `CLAUDE.md` (agent rules + lessons for this company), `Contracts/`, `Research/`, `Docs/` | company |
| `15 Initiatives/` | Programs that span several companies | initiative |
| `20 People/` | Contacts, on either side of the table | person |
| `30 Meetings/` | Processed meeting notes; originals in `30 Meetings/_raw/` | meeting |
| `40 Connections/` | Overlaps between companies: shared people, markets, intro ideas | connection |
| `50 Internal/` | How the venture runs: offerings, process, decisions | topic |
| `60 Daily/` | One note per day: what needs the owner, and the activity log | day |
| `70 Reviews/` | Weekly (later monthly/quarterly) reviews | review |
| `90 Dashboards/` | Dataview queries. Never hand-edit data here | view |
| `98 Attachments/` | Images, PDFs | file |
| `99 Templates/` | Note templates. Every new note starts from one | type |
| `_engine/` | Files installed from `brain-engine`. Don't edit here | — |

`Home.md` is the start page.

**Working on one company?** Read its `10 Companies/<Name>/CLAUDE.md` first.

## Authorship: what's the team's and what's yours

**The team's (the owner and anyone listed under Team) — never rewrite,
condense or "clean up":**
- Prose sections of company, person and connection notes (Snapshot, What we
  do, Status, Open questions, Context, Notes) and anything in `50 Internal/`
  unless they ask for the edit.
- Review sections in research notes.
- Original files: raw meeting notes in `_raw/`, contracts, deliverables.

**Yours to write:**
- Notes you create (meeting, contract, research, doc, daily, review notes),
  marked `created_by: claude`.
- The tracking fields in frontmatter (`stage`, `next_action`,
  `next_action_due`, `last_touch`, `status`), under the rules below.
- Appending lines to a company's **Log**, a daily note's **Activity log**, and
  a company `CLAUDE.md`'s **Lessons**. Append only — never edit past lines.

To change something on the team's side, propose it in the daily note under
**Needs you** instead of editing.

**Log what you do.** Every session that changes the brain appends to today's
`60 Daily/YYYY-MM-DD.md` (create it from the Daily template if missing):
`- HH:MM — what you did ([[note]])`.

## Writing for anyone outside the brain

Read `_engine/writing-style.md` before drafting or editing anything a client,
buyer, partner or the public will see. A venture's or company's own voice
rules sit on top and win where stricter.

## Frontmatter is the database

Every note in 10–40 has a `type`. Use these field names exactly, leave a field
empty rather than invent a value, and write dates as `YYYY-MM-DD`.

**Company** (`type: company`)
- `relationship`: `client` | `prospect` | `partner` | `affiliate` | `internal` | `TBD`
- `stage`: see vocabulary below
- `owner`: link to the person on our side who owns it
- `next_action`: one sentence, the single next thing that moves it
- `next_action_due`: date
- `cadence`: a standing time commitment when there's no deadline, e.g. `1–2 hrs/week`
- `last_touch`: date of the most recent meeting/email that mattered
- `repo_client`: folder in a linked repo if an engine runs for them
- `related`: links to other companies
- `partner_role`: partners only, e.g. `BD arm`
- `initiatives`: links to `15 Initiatives/` notes
- `capabilities`: short kebab-case tags (`uas-multirotor`, `market-research`...).
  Reuse existing tags before inventing new ones.

**Initiative** (`type: initiative`): `status` (`active` | `paused` | `done`),
`lead`, `owner`, `next_action`, `next_action_due`.

**Doc** (`type: doc`, in `<Company>/Docs/`, original beside it): `company`,
`kind` (`deck` | `capability-statement` | `one-pager` | `proposal` | `brief` |
`other`), `date`, `file`.

**Contract** (`type: contract`, in `<Company>/Contracts/`, signed file beside it)
- `company`: whose folder holds it — between two tracked companies, the provider's
- `parties`: links to every company that is party to it
- `initiatives`, `kind` (`msa` | `sow` | `nda` | `partnership` |
  `engagement-letter` | `amendment` | `other`)
- `status`: `draft` | `sent` | `signed` | `active` | `expired` | `terminated`
- `file`, `signed_date`, `start_date`, `end_date`
- `renewal`: `auto` | `manual` | `none`; `notice_days`: number
- `value`, `billing`: as written in the contract

**Research** (`type: research`, in `<Client>/Research/`, the client it's *for*):
`company`, `provider`, `deliverable`, `date`, `status` (`requested` |
`received` | `reviewed` | `applied` | `discarded`), `files`, `applied_to`.

**Person** (`type: person`): `companies`, `role`, `email`, `phone`, `last_touch`

**Meeting** (`type: meeting`): `date`, `kind` (`client` | `internal` |
`partner`), `companies`, `attendees`, `source`, `raw`

**Connection** (`type: connection`): `companies`, `status` (`idea` |
`exploring` | `live` | `dropped`)

**Daily** (`type: daily`): `date`. **Review** (`type: review`): `period`
(`weekly` | `monthly` | `quarterly`), `date` (the period's last day).

### Stage vocabulary

`identified` → `contacted` → `discovery` → `proposal` → `negotiation` →
`active`, plus `paused`, `completed`, `closed-lost`. `TBD` means nobody has
set it yet — a prompt for the owner, not a value to guess. Catalogued-only
companies get `stage: paused` and `next_action: Revisit later (catalogued only)`.

## Rules

1. **Never invent status.** Stage, next action and due dates come from the
   team or from a meeting note. If a meeting implies a stage change, make it
   and say so in the company's Log and today's Activity log; if it's
   ambiguous, put the question under **Needs you**.
2. **Mark inference.** Anything not stated by a client or the team gets `(INFERRED)`.
3. **Every change to a company gets a Log line**: `- YYYY-MM-DD — what changed (source)`.
4. **Link, don't copy.** Detail that lives in a linked repo (named in the
   venture's `CLAUDE.md`) stays there; notes summarize and point to it. A
   finished list or build comes back as one Doc note plus a Log line, never
   the bulk data.
5. **Brand separation.** Brands the venture's `CLAUDE.md` lists as separate
   never mix in outreach identity, notes, people or action items, even when
   one meeting covers both.
6. **Action items are tasks**, in this exact shape:
   `- [ ] Send revised proposal [owner:: [[Person Name]]] [due:: 2026-11-12]`
7. Filenames: companies and people by plain name; meetings
   `YYYY-MM-DD Company - Topic.md` (`Internal` for internal meetings);
   contracts `YYYY-MM-DD Company - Kind.md`; research
   `YYYY-MM-DD Provider - Deliverable.md`; daily `YYYY-MM-DD.md`; weekly
   reviews `YYYY-Www Weekly Review.md`. No `/` in filenames.
8. **Contracts are read, never edited.** Keep the signed file byte-for-byte.
   Quote unclear terms rather than paraphrase.
9. **Keep context narrow.** Start from frontmatter, the relevant company
   folder and its `CLAUDE.md`, and the last few meetings.
10. **Lessons go where they'll be read.** Company-specific lessons go in that
    company's `CLAUDE.md` **Lessons**, dated. Lessons about *how to do the
    work* (true for any venture) are candidates for the engine: note them
    under **Needs you** as "promote?".
11. **One brain per run.** Never read or write another venture's brain from
    this one. Shared tools keep nothing between ventures.

## Skills

| Skill | Use when |
|---|---|
| `process-inbox` | "process the inbox", or files dropped in `00 Inbox/` |
| `daily-brief` | "morning brief", "what needs me today" |
| `weekly-review` | "weekly review", end of week |
| `new-company` | adding a company, prospect or partner |
| `update-engine` | "update the engine", or the weekly review shows a newer engine |
| `promote` | "promote this", moving something built here into the engine |

A venture may add its own skills in `.claude/skills/`. Those are left alone by
`update-engine`.
