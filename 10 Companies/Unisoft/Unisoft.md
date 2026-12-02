---
type: company
relationship: TBD
stage: TBD
industry: Medical surfaces: disposable air mattresses (IP and manufacturing)
website: 
owner: "[[John David Phillips]]"
next_action: Follow-up call with Rob Crousure (Monday 8 or 11 a.m. PT)
next_action_due: 2026-11-30
last_touch: 2026-11-24
repo_client:
related: ["[[AllHeart]]", "[[FBD Groups]]", "[[Anthros]]"]
initiatives: []
capabilities: []
created_by: claude
tags: [company]
---
# Unisoft

## Snapshot
Spin-off of a packaging-machinery maker ("Trillby", INFERRED spelling) that patented a disposable, recyclable air mattress and built one low-volume machine (~3,000/month, cost ~$1M) to prove it. Sold some to the VA at almost $1,000 each. Wants out of the business, not to scale it. Name spelling unconfirmed. Introduced by [[Rob Crousure]], who also represents them (2026-11-24 call).

## What we do for them / with them
Undecided. Possibly a new venture: acquire the IP and machine (earnout, not cash up front) and sell into the gap left by Medline's FDA problems. Rob's example numbers only: $0.5–1M up front, ~16% of top line to $10M.

## Status
Opportunity, first discussed 2026-11-24.

## Open questions
- Exact name and parent company.
- Who would run manufacturing, where, and who funds it?
- Is this a PL&C deal, a new company, or something else?

## People
```dataview
TABLE WITHOUT ID file.link AS Person, role AS Role, last_touch AS "Last touch"
FROM "20 People"
WHERE contains(companies, this.file.link)
```

## Meetings
```dataview
TABLE WITHOUT ID file.link AS Meeting, kind AS Kind
FROM "30 Meetings"
WHERE contains(companies, this.file.link)
SORT date DESC
```

## Open action items
```dataview
TASK
FROM "30 Meetings"
WHERE !completed AND contains(companies, this.file.link)
```

## Connections
```dataview
LIST status
FROM "40 Connections"
WHERE contains(companies, this.file.link)
```

## Contracts
```dataview
TABLE WITHOUT ID file.link AS Contract, kind AS Kind, status AS Status, start_date AS Start, end_date AS End
FROM "10 Companies"
WHERE type = "contract" AND (company = this.file.link OR contains(parties, this.file.link))
SORT start_date DESC
```

## Research
```dataview
TABLE WITHOUT ID file.link AS Research, provider AS From, deliverable AS Deliverable, status AS Status
FROM "10 Companies"
WHERE type = "research" AND company = this.file.link
SORT date DESC
```

## Docs
Decks, capability statements, one-pagers, proposals.
```dataview
TABLE WITHOUT ID file.link AS Doc, kind AS Kind, date AS Date
FROM "10 Companies"
WHERE type = "doc" AND company = this.file.link
SORT date DESC
```

## Assets
Repo folders, proposals, decks, docs.

## Log
- 2026-11-25 — note created from Gregg's call with Rob ([[2026-11-24 Unisoft - Rob Crousure opportunities]]) and John David's context ([[2026-11-25 Internal - BD pipeline review]]). Relationship and stage TBD. Next action: follow-up with Rob 2026-11-30.
- 2026-11-25 — relationship and stage stay TBD until John David decides whether it's a venture (John David).
