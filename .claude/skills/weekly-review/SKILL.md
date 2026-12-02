---
name: weekly-review
description: Run the weekly review — summarize the week from daily notes, meetings and company logs, interview the owner on each live relationship, apply the status updates they give, and write the review note in "70 Reviews/". Use for "weekly review", "end of week", "let's review the week".
---

# Weekly review

Read `CLAUDE.md` first. This is an interview: the owner supplies the status;
you organize, ask and record.

## 1. Prepare (before asking anything)

For the ISO week being reviewed (default: the current week, Mon–Sun):
- Read this week's `60 Daily/` notes (Activity log, Needs you) and meetings in
  `30 Meetings/` dated this week.
- From each company's **Log**, collect lines dated this week.
- Pull the same "slipping" list the daily brief uses: overdue next actions,
  quiet relationships, unsigned contracts, research waiting on review.
- List companies with a `cadence`. For each, check the week's daily notes and
  its Log for work done; if none, it's slipping.
- Read last week's review in `70 Reviews/`, if any, for its priorities.
- **Engine check:** compare `_engine/VERSION` with the engine's `VERSION`
  (sibling `../brain-engine`, after `git pull`). If newer, list what changed
  from its `CHANGELOG.md`. Also collect any "promote?" items from this week's
  Needs you.

## 2. Draft the review

Create `70 Reviews/YYYY-Www Weekly Review.md` from
`99 Templates/Weekly Review.md` (`date:` = the week's Sunday). Fill **Wins**,
**Pipeline movement**, **Slipping**, **Connections spotted**, **Decisions
made** and **Engine** from what you gathered, with links. Leave **Next week's
priorities** empty.

## 3. Interview

Walk the live companies (stage not `completed`/`closed-lost`), slipping ones
first. For each, ask in one short message: anything new, is the stage right,
what's the next action and when. Batch quiet or unchanged companies into one
question ("No change on X, Y, Z?"). Then ask about last week's priorities,
next week's top 3, and whether to run `update-engine` or `promote` anything.

Prefer multiple-choice questions where the options are clear.

## 4. Apply

- Update `stage`, `next_action`, `next_action_due`, `last_touch` exactly as
  the owner said, with a Log line per company:
  `(weekly review [[YYYY-Www Weekly Review]])`.
- Anything that belongs in a prose section — ask before writing it there, or
  put it under **Needs you** in today's daily note.
- Company lessons → that company's `CLAUDE.md` **Lessons**.
- Fill **Next week's priorities** with their words.
- Append to today's daily Activity log.

## 5. Close

In chat: what changed, and anything still unresolved.
