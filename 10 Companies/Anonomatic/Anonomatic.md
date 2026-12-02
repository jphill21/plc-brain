---
type: company
relationship: TBD
stage: paused
industry: Data privacy / PII protection
website: https://anonomatic.com
owner: "[[John David Phillips]]"
next_action: Revisit later (catalogued only)
next_action_due:
last_touch:
repo_client:
related: []
initiatives: []
capabilities: [pii-protection, data-anonymization, privacy-compliance, data-cleanroom]
created_by: claude
tags: [company]
---
# Anonomatic

## Snapshot
Protects personal data while keeping it usable for AI, analytics, sharing and testing. A **PII Vault** inside the customer's environment separates identifying values (name, email, DOB, ID) from the rest of the record, with patented PolyAnonymization and "Data Sundering". Also Privacy ETL, Privacy SQL, a privacy-compliant data cleanroom and test-data automation. Runs as one container on public cloud, private cloud or on-prem; "Anonomatic never receives or sees" customer data.

- Leadership: Matt Fleck (co-founder, CEO), Neil Heller (co-founder, COO). Advisors include Gregory Akers (ex-Cisco SVP, government security) and Troy Mounts, MD
- Partner: Teradata (built-in privacy provider). Deployments: L.A. Trust for Children's Health, C&A Mexico
- Industries: financial services, healthcare, education, retail, government. No certifications stated (claims to support SOC 2, FedRAMP, HIPAA Safe Harbor efforts). No institutional investors

## What we do for them / with them
Nothing yet. Catalogued with their website for reference; to revisit later.

## Status
Catalogued (stage `paused`). Relationship not set.

## Open questions
- When revisited: client for lead gen, a partner to bring into deals, or both?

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
- Website: https://anonomatic.com
- Contact: sales@anonomatic.com · contact form (Sales, Support, Partnership)

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — catalogued only, revisit later; stage → paused (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): Gregg to add context in his brain dumps.
