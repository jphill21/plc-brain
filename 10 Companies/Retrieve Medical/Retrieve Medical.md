---
type: company
relationship: partner
stage: discovery
industry: Health IT / medical records
website: https://retrievemedical.com
owner: "[[John David Phillips]]"
next_action: "Call with Steve Peterson, 2 p.m. ET; goal: a letter of intent to work together"
next_action_due: 2026-12-01
last_touch:
repo_client:
related: ["[[CoverMe]]", "[[F3 (Faith Friends and Family)]]"]
initiatives: []
capabilities: [medical-records-access, health-interoperability, health-it]
created_by: claude
tags: [company]
---
# Retrieve Medical

## Snapshot
Bedminster, NJ. "Secure, portable access to complete medical records" with patent-pending technology. **Retrieve Passport** (consumer record access) and **Enterprise & Custom Solutions** built on Passport and PreviewMD: clinical network optimization, behavioral health and multi-system environments, enterprise workforce health. Interoperates with TEFCA and HIEs. Sells to "healthcare organizations, enterprises, and government entities."

- Leadership: Jerry E. Swon (CEO), Dr. Mark Rosenberg (Chairman), Dr. Donald Thomas III (CMO), Jason Pottinger (COO), Joerg Klaube (CFO), Paul Galvin (CTO), Thomas Swon (Director, Business Development)
- No certifications, customers, founding year or funding stated

## What we do for them / with them
Two possible uses:
- **CoverMe:** wrap Retrieve's medical-record access into the CoverMe process.
- **F3 / Faith Lifeline:** people in emergency situations have their records in place ahead of time.

## Status
Partner, discovery. A preliminary introductory meeting has happened. No next steps yet.

## Open questions
- Who was in the intro meeting, and who's our main contact?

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
- Website: https://retrievemedical.com · Passport: https://www.retrievepassport.com
- Contact: info@retrievemedical.com · (844) 473-8743 · 376 Main Street, Suite 100, Bedminster, NJ 07921

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — relationship → partner, stage → discovery (still working out the partnership). Uses: wrap into the CoverMe process; F3 emergency-preparedness use case. Preliminary intro meeting held; no next steps yet (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): named as a possible F3 deal.
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): call with [[Steve Peterson]] set for Tuesday 2026-12-01 at 2 p.m. ET, aiming for a letter of intent. Next action set.
