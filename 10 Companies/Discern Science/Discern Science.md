---
type: company
relationship: TBD
stage: paused
industry: Security tech / deception detection
website: https://www.discernscience.com
owner: "[[John David Phillips]]"
next_action: Revisit later (catalogued only)
next_action_due:
last_touch:
repo_client:
related: []
initiatives: []
capabilities: [deception-detection, automated-interviewing, credibility-assessment]
created_by: claude
tags: [company]
---
# Discern Science

## Snapshot
Discern Science International Inc. Automated deception detection: **AVATAR** (Automated Virtual Agent for Truth Assessments in Real-Time) runs an automated interview, fuses sensor data and scores deception. Claims 80–85% accuracy in studies at European, Canadian and US airports and the Nogales, AZ port of entry, versus 54% for humans (company's own figures). Targets airports, government institutions, mass transit hubs and stadiums. Research roots since 2009; technology licensed 2018; company co-founded July 2019.

- Leadership: Sailesh Saxena (CEO), Jay F. Nunamaker Jr. (co-founder, Chairman), Aaron Elkins (CIO), Judee Burgoon (Chief Research Officer), Douglas Derrick (CTO), David Mackstaller (CSO, co-founder), Bradley L. Walls (COO). Several are University of Arizona academics

## What we do for them / with them
Nothing yet. Catalogued with their website for reference; to revisit later.

## Status
Catalogued (stage `paused`). Relationship not set.

## Open questions
- When revisited: what's the relationship and what do they want from us?
- Program integrity: automated interviews for benefits fraud investigations would line up with CaseVue (INFERRED). Have they worked in that space?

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
- Website: https://www.discernscience.com
- Contact: info@discernscience.com · contact form

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — catalogued only, revisit later; stage → paused (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): Gregg to add context in his brain dumps.
