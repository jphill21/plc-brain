---
type: company
relationship: prospect
stage: discovery
industry: Ergonomic seating (office chair for back pain)
website: 
owner: "[[John David Phillips]]"
next_action: Go/no-go on Anthros under the new GovBox–Rob structure
next_action_due: 
last_touch: 2026-11-30
repo_client:
related: ["[[AllHeart]]", "[[FBD Groups]]", "[[Unisoft]]"]
initiatives: []
capabilities: []
created_by: claude
tags: [company]
---
# Anthros

## Snapshot
Office chair for back pain and spinal alignment, about $2,000 retail, designed by seating and mobility people from a large mobility company. Not marketed as a medical device. Sold through commercials, Relax the Back and chiropractors. Rob's firm Magnia has a 5% of net revenue deal to bring it into the VA and government (2026-11-24 call).

## What we do for them / with them
Undecided. Lead the VA and federal channel (VA patients and federal employees needing accommodation); Rob would shift part of Magnia's 5% to us. Rob sizes the VA line at $20–50M a year.

## Status
Opportunity, first discussed 2026-11-24.

## Open questions
- Our share of the 5%, and the agreement structure.
- Is this a GovBox client deal?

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
- 2026-11-25 — note created from Gregg's call with Rob ([[2026-11-24 Unisoft - Rob Crousure opportunities]]) and John David's context ([[2026-11-25 Internal - BD pipeline review]]). Relationship and stage TBD. A separate Anthros call is to be set up.
- 2026-11-25 — relationship → prospect, stage → discovery (likely a GovBox client; John David approved Claude's suggestion).
- 2026-11-30 — Partnership call with Rob ([[2026-11-30 Phillips Land and Capital - Partnership with Rob Crousure]]): Anthros is government-only and was priced before the new structure; it needs a quick go/no-go. Someone has to take it into the VA on the ground. Next action updated. last_touch → 2026-11-30 (via Rob).
