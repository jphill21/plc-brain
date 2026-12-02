---
name: daily-brief
description: Create or refresh today's daily note in "60 Daily/" with what needs the owner today — overdue next actions, quiet relationships, unsigned contracts, research waiting on review, open action items — and give a short brief in chat. Use for "morning brief", "what needs me today", "start my day".
---

# Daily brief

Read `CLAUDE.md` first. "The owner" is the person named as owner there; if
someone else on the team asks, brief them on items they own.

1. **Open today's note** `60 Daily/YYYY-MM-DD.md`; create it from
   `99 Templates/Daily.md` if missing (`created_by: claude`). Never remove
   anything already in it.

2. **Gather, from frontmatter only** (don't read note bodies unless needed):
   - Companies (`type: company`) whose `next_action_due` is today or past.
   - Live companies (stage not `completed`/`closed-lost`/`paused`) with no
     `next_action`, or `last_touch` older than 14 days or empty.
   - Contracts with `status: draft|sent`, and active contracts whose notice
     deadline (`end_date − notice_days`) falls within 30 days.
   - Research with `status: received` (waiting on review) or `requested` for
     more than 14 days (chase the provider).
   - Open tasks (`- [ ]`) in `30 Meetings/` and `Contracts/` notes due today
     or earlier, or owned by the person being briefed with no due date.
   - Anything still sitting in `00 Inbox/` besides `README.md`.

3. **Write "Needs you"** in today's note: one checkbox per item, most urgent
   first, each linking the note it comes from. Collapse duplicates. At most
   ~10 items, then "+N more on [[Follow-ups]]". Don't duplicate items already
   listed there today.

4. **Log it**: append `- HH:MM — daily brief refreshed` to the Activity log.

5. **In chat**, give the brief in a few lines: the top 3 things, then counts
   for the rest. Don't change any company's stage or next action — only
   surface them.
