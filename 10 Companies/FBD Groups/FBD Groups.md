---
type: company
relationship: prospect
stage: discovery
industry: Generators and portable power; fold-out housing (distribution)
website: https://fbdgroups.com (INFERRED, from John David's spelling)
owner: "[[John David Phillips]]"
next_action: Gregg follows up on the battery deal
next_action_due: 
last_touch: 2026-11-30
repo_client:
related: ["[[AllHeart]]", "[[Unisoft]]", "[[Anthros]]"]
initiatives: []
capabilities: []
created_by: claude
tags: [company]
---
# FBD Groups

## Snapshot
Aggregator and distributor of generators (Jackery as tier 1, down to tier 3) and fold-out housing. Taiwanese-owned, based in Los Angeles County (INFERRED). Ships about 20,000 generators a day (about $10M) through Jackery. Came to us through [[Rob Crousure]] and a Jackery marketing firm that has no government sales experience (John David, 2026-11-25).

## What we do for them / with them
Undecided. Three options: (1) GovBox as their BD arm on a monthly retainer (most likely); (2) unbranded products on the F3 marketplace; (3) a line branded to F3 or another of our brands, drop-shipped by FBD. Also possible: getting them (or us) on the federal sales website. Margins are thin (John David, 2026-11-25).

## Status
New opportunity via Rob, first discussed 2026-11-24. Nothing decided.

## Open questions
- Which of the three plays?
- Exact company name and website.
- Name of the Jackery marketing firm ("delightful").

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
- 2026-11-25 — note created from Gregg's call with Rob ([[2026-11-24 Unisoft - Rob Crousure opportunities]]; FBD part not in the recording) and John David's context ([[2026-11-25 Internal - BD pipeline review]]). Relationship and stage TBD. Next action: follow-up with Rob 2026-11-30.
- 2026-11-25 — relationship → prospect, stage → discovery (likely a GovBox client; John David approved Claude's suggestion).
- 2026-11-30 — Partnership call with Rob ([[2026-11-30 Phillips Land and Capital - Partnership with Rob Crousure]]): Gregg will follow up on "the battery thing"; no details captured. The Monday follow-up with Rob happened as this call. Next action updated. last_touch → 2026-11-30.
