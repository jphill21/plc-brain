---
type: company
relationship: prospect
stage: discovery
industry: Nonprofit / disaster technology response
website: https://www.itdrc.org
owner: "[[John David Phillips]]"
next_action: Meet in person (DC, Dallas, or both)
next_action_due:
last_touch: 2026-11-09
repo_client:
related: ["[[F3 (Faith Friends and Family)]]"]
initiatives: []
capabilities: [disaster-connectivity, emergency-it-support, gis-mapping, volunteer-mobilization]
created_by: claude
tags: [company]
---
# ITDRC

## Snapshot
Information Technology Disaster Resource Center: volunteer-driven 501(c)(3) (EIN 26-3865869), 5,000+ volunteers. Free connectivity, technology and volunteer support for communities and relief organizations after disasters: temporary internet, WiFi and charging in shelters, loaned IT equipment, "smart hands" for public safety and emergency management, plus a remote team for help desk, GIS/mapping, data analytics and network design. Teams usually arrive within 24 hours and stay 3–6 weeks. FEMA Tech Sector Collaboration Partner.

- Partners include AWS, AT&T, Cisco, Dell, Google, Microsoft, T-Mobile, Booz Allen, UPS Foundation; works with Team Rubicon, American Red Cross, Salvation Army
- Recent deployments: Hurricanes Helene and Milton, Central Texas flooding, Midwest tornadoes, Hurricane Melissa (Jamaica)
- Leadership and HQ not stated on the site

## What we do for them / with them
Candidate partner for [[Faith Lifeline]], sitting under F3. Their connectivity and GIS work fits next to OrrenMashk's aerial products and CORD (INFERRED).

## Status
Prospect, discovery. Preliminary meeting 2026-11-09 was very positive; in-person meeting next, in DC, Dallas, or both.

## Open questions
- Who's our contact there?
- When and where is the in-person meeting?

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
- Website: https://www.itdrc.org
- Contact: 24-hour activation line 1-866-217-5777 · support@itdrc.org · partner@itdrc.org

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — relationship → prospect; Faith Lifeline candidate under F3 (John David). Stage → discovery because a preliminary meeting happened today and was very positive ([[2026-11-09 ITDRC - Preliminary meeting]]). Next: in-person meeting, DC and/or Dallas.
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): named as a possible F3 deal.
