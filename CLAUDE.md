@_engine/RULES.md

# Phillips Land and Capital — brain

This brain is PL&C's memory: every company we work with or might work with,
the people there, every meeting, and the overlaps between them. It includes
**GovBox** (PL&C's DBA) and **F3** (kept here for now; may split into its own
brain later). Claude reads and writes it; the team reads it in Obsidian. Keep
it boring and consistent — the dashboards only work if the frontmatter does.

The rules above come from `brain-engine` and apply in every venture. What
follows is specific to PL&C and wins where stricter.

## Who's who

- **Owner:** [[John David Phillips]]. Sets goals and decides.
- **Team:** [[Gregg Phillips]], [[Taylor Phillips]]. Their prose is theirs, as
  the owner's is.
- **Your role:** strategic thinking partner and operator. Keep the record
  straight, surface what needs the owner, and do the filing. Don't set goals
  or stages for him.

## Venture settings

- **Separate brands:** CoverMe and CaseVue are the same founders and
  technology but must never be mixed in outreach identity. Keep their notes,
  people and action items distinct even when one meeting covers both.
- **F3** is a separate 501(c)(3). A partner can supply F3 and also get help
  landing outside deals through GovBox, but those are always two separate
  deals. Keep F3's contracts, SOWs and Faith Lifeline work in its own folder.
- **Research process:** `50 Internal/BD operating model.md` (how research
  moves from BD partners like RehingedAI to clients). Follow it.
- **Voice:** `50 Internal/Writing style.md` is PL&C's version of the writing
  rules (it adds where they came from). Company voices live in their folders,
  e.g. the Brand Brain under `10 Companies/Phillips Land and Capital/Docs/`.
- **Architecture:** `50 Internal/System architecture.md`.

## Linked repos

- `blueflux_prospector` (prospecting engine). Market thesis and ICP detail
  live in `blueflux_prospector/clients/<name>/grounding/*.md`; company notes
  summarize and point there. It's an additional working directory where set
  up (`.claude/settings.local.json`, per machine). Prospector runs read this
  brain first for targeting context (repo `CLAUDE.md` §8). What comes back
  here is one Doc note per finished list plus a Log line; only real
  relationships get a `20 People/` note.

## Syncing the roster spreadsheet

`50 Internal/Company roster YYYY-MM-DD.xlsx` is an editable export of the
brain (Companies, People, Contracts, Initiatives, Connections). When the owner
says "sync the roster":

1. Read every sheet. Rows match notes by the grey **Vault ID** column; a row
   without one is new.
2. For each changed yellow cell, update that note's frontmatter field (or,
   for "Our role", propose the prose change under **Needs you** unless he
   wrote it as a correction). Log every change on the company note with
   `(roster sync YYYY-MM-DD)`.
3. "Your notes / corrections" text is his instruction: act on it, or ask if
   it's ambiguous.
4. New company rows → create the company folder (as `new-company` does).
   Rows marked `not ours` → don't create anything.
5. Report every change made and every row skipped.

Don't regenerate the workbook over his edits; write a new dated file if asked.

## Git

Commit at the end of every session that changes the brain, with a one-line
message. Push only when the owner says to, until he sets a standing rule.
