---
type: company
relationship: client
stage: paused
industry: Privacy hardware / secure connectivity
website: https://klok.global
owner: "[[John David Phillips]]"
next_action: Revisit later (catalogued only)
next_action_due:
last_touch:
repo_client:
related: ["[[CoverMe]]", "[[CaseVue]]"]
initiatives: []
capabilities: [privacy-hardware, device-anonymization, anti-tracking]
created_by: claude
tags: [company]
---
# Klok

## Snapshot
Owned by [[Gregg Phillips]]. Sells the **Privacy Hub**, a Wi-Fi hotspot that protects the user's privacy by obfuscating IMEI codes and IP address, defeating common tracking methods.

- Started B2C; now shifting to B2B and especially **B2G**.
- Several federal, military and intelligence applications for the Privacy Hub.

## What we do for them / with them
Nothing yet. Catalogued; not a priority right now, but we'll do something eventually.

## Status
Catalogued (stage `paused`). Relationship set to client like Gregg's other companies, CoverMe and CaseVue (INFERRED).

## Open questions
- Brief write-up from John David to come.
- When revisited: does it come into Phillips Land and Capital, and does the B2G work run through GovBox?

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
- Website: https://klok.global (white papers under Resources)

## Log
- 2026-11-10 — note created from John David's description; catalogued only, revisit later; stage → paused (John David).
- 2026-11-10 — website confirmed as klok.global by Gregg on the Rehinged call. Multiple people work on Klok; its white papers (under Resources) were built over years, and Gregg says they don't match the depth of Rehinged's Market Pulse ([[2026-11-10 CoverMe - Rehinged working session 1]]).
- 2026-11-20 — PL&C members meeting ([[2026-11-20 Phillips Land and Capital - Members meeting]]): "maybe put part of Cloak in there," a possible partial equity stake in Phillips Land and Capital. Not decided. Stage unchanged.
