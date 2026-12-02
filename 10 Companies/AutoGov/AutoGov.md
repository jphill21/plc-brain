---
type: company
relationship: affiliate
stage: TBD
industry: Government eligibility technology
website: 
owner: "[[John David Phillips]]"
next_action: 
next_action_due:
last_touch:
repo_client: 
related: ["[[CoverMe]]", "[[CaseVue]]"]
tags: [company]
---
# AutoGov

## Snapshot
AutoGov, Inc. (Austin, TX), the predecessor company that CoverMe and CaseVue both descend from. Founders Gregg A. Phillips and Rose A. Hayden.

## What we do for them / with them
Not a client — kept as the shared origin so the CoverMe/CaseVue relationship and its people stay connected.

## Status
Not yet set — fill in stage, next action and last touch.

## Open questions
- Is AutoGov still an operating entity, or historical only?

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
- Supplied the 2009/2012 white papers and LTC case study referenced in the CoverMe and CaseVue grounding docs.

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
