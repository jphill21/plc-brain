---
type: company
relationship: prospect
stage: contacted
industry: Health IT / data and analytics
website: https://www.healthcatalyst.com
owner: "[[John David Phillips]]"
next_action: Gregg's meeting with Simeon Kohl (next week)
next_action_due:
last_touch: 2026-11-11
repo_client:
related: ["[[CoverMe]]"]
initiatives: []
capabilities: [healthcare-analytics, revenue-cycle, population-health, health-data-platform]
created_by: claude
tags: [company]
---
# Health Catalyst

## Snapshot
Data and analytics technology, software and services for healthcare organizations on a cloud platform; 1,100+ healthcare organizations, mostly health systems (Allina, Banner, MedStar, UPMC, WakeMed, Queen's) plus AlohaCare. Five areas: Data & Analytics, Clinical Quality, **Revenue & Cost** (revenue cycle integrity, denials, coding, chargemaster, supply chain, labor), Population Health & Value-Based Care, Regulatory & Cybersecurity. Publicly traded (Nasdaq: HCAT), headquartered in Utah — from general knowledge, not confirmed on the site (INFERRED).

- Leadership: Simeon "Sim" Kohl (CEO), Jason Alger (CFO), Lynne Dossey (Chief Growth Officer), Ben Albert (Chief Business Officer), Kyle Salyers (CSO, SVP Corporate Development)
- No uncompensated-care, charity-care or Medicaid-eligibility product mentioned

## What we do for them / with them
Someone we know. Relates to CoverMe directly, and possibly to other clients. Rehinged prepared a Market Draft for the intro meeting.

## Status
Intro call with [[Simeon Kohl]] (CEO) being scheduled.

## Open questions
- After the intro: partner, channel for CoverMe, or something else?
- Date of the intro call.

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
- Website: https://www.healthcatalyst.com (investor site wasn't readable)

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — someone we know; contact Sim Kohl (CEO); intro call being scheduled; relates to CoverMe and possibly others (John David). Set relationship → prospect and stage → contacted as the closest fit (INFERRED, to confirm after the call). Filed Rehinged's meeting-prep Market Draft ([[2026-11-05 RehingedAI - Market Draft]]).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): Gregg's top-priority deal right now. Possible partner or subcontractor role, possibly both CoverMe work and GovBox work. Simeon has asked Gregg about a Mississippi bid and hiring a lobbyist; Gregg sees an opening for GovBox.
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): no update; Gregg will follow up with Simeon Kohl and may raise the [[Unisoft]] bed opportunity.
