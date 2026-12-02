# Home

## Daily
- **Today's note:** open with the calendar/Daily note button, or tell Claude
  "morning brief" to fill in what needs you.
- **End of week:** tell Claude "weekly review" — it interviews you and updates
  every company.
- [[Follow-ups]] — what's overdue, quiet, unsigned, or waiting on review
- [[Pipeline]] — every company by relationship and stage
- [[Contracts]] — active agreements, renewals, missing paperwork
- [[BD Research]] — research in flight and where it was applied
- [[Connections]] — overlaps between companies
- [[Capabilities]] — who can do what, and the initiatives they're in

## Initiatives
```dataview
LIST lead
FROM "15 Initiatives"
WHERE type = "initiative" AND status = "active"
```

## Capture
- **Anything at all** — meeting notes, contracts, research, decks, capability
  statements, voice memos, a messy list of thoughts: drop it in `00 Inbox/`,
  then tell Claude "process the inbox". You never need to decide where it goes.
- **New company:** tell Claude "add a company". It asks a few questions and
  builds the folder (company note, agent rules, Contracts, Research).
- **How research flows from partners to clients:** [[BD operating model]].

## Recent meetings
```dataview
TABLE WITHOUT ID file.link AS Meeting, kind AS Kind, companies AS Companies
FROM "30 Meetings"
WHERE type = "meeting"
SORT date DESC
LIMIT 10
```

## How this vault works
See `CLAUDE.md` for the folder layout, field definitions and stage vocabulary.
