---
name: process-inbox
description: File everything in "00 Inbox/" — AI meeting notes, contracts, research deliverables, company docs and brain dumps — into structured notes, link them to companies and people, extract action items and dates, and update company status. Use when the user says "process the inbox", "file these", or drops a transcript, contract or research file in.
---

# Process the inbox

Read `CLAUDE.md` first (it imports `_engine/RULES.md`) — the frontmatter
fields, authorship rules and other rules there are binding. If the venture's
`CLAUDE.md` names a research or BD process note, read it before filing
research. Before writing anything about a company, read its
`10 Companies/<Name>/CLAUDE.md` (rules and lessons).

Every note you create gets `created_by: claude` in its frontmatter.

For each file in `00 Inbox/` (skip `README.md` and `_processed/`), read the
whole thing and decide what it is: a **meeting**, a **contract** (including
schedules, SOWs and pricing addenda), a **research deliverable**, a company
**doc** (deck, capability statement, one-pager, proposal), or a **brain dump**
(a team member's own unstructured notes, voice memo transcripts, lists). If
you can't tell, leave it in the inbox and ask.

A contract between two companies we track is filed under the provider's
folder, with both in `parties`. If several companies are working on one
program, check `15 Initiatives/` and link it.

## Resolve entities (all types)

Match companies against `10 Companies/*/` and people against `20 People/`
(tolerate spelling and spacing variants of the same name). For anything new:
- a new **person** → create from `99 Templates/Person.md` with what the
  source actually says (name, role, company). No guessed emails.
- a new **company** → create `10 Companies/<Name>/` with `<Name>.md` from
  `99 Templates/Company.md` (`relationship: TBD`, `stage: TBD`), `CLAUDE.md`
  from `99 Templates/Company CLAUDE.md`, and empty `Contracts/` and
  `Research/` folders. Add "classify <Name>" under **Needs you** in today's
  daily note.

## Meeting notes

1. Identify meeting date, attendees, companies, `kind` (`client`, `partner`,
   `internal`) and the notetaker. If the date isn't in the file, use the
   file's modified date and mark it `(INFERRED)`.
2. Write `30 Meetings/YYYY-MM-DD Company - Topic.md` from
   `99 Templates/Meeting.md`:
   - **Summary** — 3–6 bullets, what actually matters for the business.
   - **Decisions** — only things that were decided, not discussed.
   - **Action items** — tasks in the exact format from rule 6. Owner and due
     date only if the notes give them.
   - **Signals & opportunities** — new deals, cross-company overlaps, risks.
   - **Open questions** — what's unresolved.
   - Keep each company's items separate if one meeting covered several, and
     respect brand separation.
3. Move the original to `30 Meetings/_raw/` (prefix the date if missing) and
   set `raw:` to link it. Never edit the original's text.
4. If the meeting commissioned research, create a Research note with
   `status: requested` (see below).

## Contracts

1. Identify the counterparty, kind, and whether it's signed (look for
   signatures and dates, not just a signature block).
2. Move the file to `10 Companies/<Company>/Contracts/`, prefixing the date
   (signed date, else effective date) if missing. Never modify the file.
3. Create `YYYY-MM-DD Company - Kind.md` beside it from
   `99 Templates/Contract.md`. Fill frontmatter only from what the document
   says, and fill **Key terms** with clause references. Embed the file
   (`![[...]]`) and set `file:`.
4. Turn obligations with dates into tasks under **Obligations & dates to
   watch** (deliverables we owe, notice deadlines = `end_date − notice_days`).
5. Unsigned draft → `status: draft` (or `sent` if the source says it went out).

## Research deliverables

1. Identify the **client it's for** (not the provider), the provider, and the
   deliverable type (vocabulary from the venture's research process note, if
   any).
2. If a matching Research note with `status: requested` exists, use it;
   otherwise create `YYYY-MM-DD Provider - Deliverable.md` from
   `99 Templates/Research.md` in `10 Companies/<Client>/Research/`.
3. Move the files beside the note, link them in `files:`, set
   `status: received`, and write **What came back** in our words.
4. Do **not** fill **Our review** or mark it `reviewed`/`applied` — that's a
   human step. You may add a short "Checks for review" list of claims that
   conflict with what the brain already says.
5. If one deliverable covers two separate brands, split it into two notes.

## Company docs

1. Identify whose doc it is and its `kind`.
2. Move the file to `10 Companies/<Company>/Docs/` (date-prefixed) and create
   a note beside it from `99 Templates/Doc.md` with **Key points** in our
   words, with page references.
3. If it reveals capabilities, add tags to the company's `capabilities`
   (reuse existing tags). If it contradicts the company note, list the
   conflict under **Needs you** — don't rewrite the note.

## Brain dumps

1. Split it into items: a fact or update about a company, a task, an idea
   connecting companies, a new company or person, or a general thought.
2. Route each item:
   - company fact/update → a Log line on that company `(brain dump YYYY-MM-DD)`;
     if it clearly changes stage or next action, update the field too.
   - task → a task line in today's daily note under **Needs you**, with
     owner/due if given.
   - idea connecting companies → `40 Connections/` (`status: idea`) or the
     relevant `15 Initiatives/` note's Open questions.
   - new company/person → create as in "Resolve entities".
   - general thought → today's daily note under **Notes**, verbatim, with
     who said it.
3. Move the original to `00 Inbox/_processed/` (date-prefixed). Never edit it.

## Update companies and people (all types)

- `last_touch` → the meeting date (meetings only; only if later than current).
- `stage`, `next_action`, `next_action_due` → only if the source clearly
  changed them. A newly signed client contract can move stage to `active`.
- Append a Log line to every company touched:
  `- YYYY-MM-DD — <what changed> ([[note]])`.
- Update each meeting attendee's `last_touch` the same way.
- New overlaps between companies → add to or create a `40 Connections/` note
  with `status: idea`.
- Never rewrite prose sections of company or person notes; propose edits
  under **Needs you**.
- Lessons about a company → its `CLAUDE.md` **Lessons**.

## Log it

Append one line per filed item to today's `60 Daily/YYYY-MM-DD.md` Activity
log (create it from the Daily template if missing), and add anything needing a
decision under **Needs you**.

## Report back

Briefly: what was filed where; companies/people created (flag the `TBD`
ones); stage changes; contract dates worth a reminder; research waiting for
review; action items with no owner or due date; and anything you weren't sure
about.
