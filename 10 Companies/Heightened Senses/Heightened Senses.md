---
type: company
relationship: prospect
stage: identified
industry: Defense / UAS and counter-UAS integration
website: https://heightenedsenses.net
owner: "[[John David Phillips]]"
next_action:
next_action_due:
last_touch:
repo_client:
related: ["[[OrrenMashk Group]]"]
initiatives: []
capabilities: [uas-integration, c-uas-detection, c-uas-integration, radar-lease, photogrammetry, operator-training, procurement-support, ndaa-compliance, federal-prime, sdvosb]
created_by: claude
tags: [company]
---
# Heightened Senses

## Snapshot
Heightened Senses LLC, Sneads Ferry, NC. UAS and counter-UAS integrator ("not a manufacturer"): requirement definition, technology selection, integration, operator training and procurement support. Founded July 2023 by [[Paul Chambers]] (Buck), founder and owner — the same operators as [[OrrenMashk Group]] (per John David).

- **SBA-certified SDVOSB** (no cert number shown) · UEI SSZREV67GJK5 · CAGE 9XFG8
- **USAF prime contractor:** FA480326P0068, Robin Radar IRIS 3D radar lease for the 20th Fighter Wing, Shaw AFB, awarded September 2026 as a small-business set-aside
- Authorized reseller/fulfillment for Red Cat, Ondas Sentinel, Robin Radar, ARK Electronics, Desert Rotor
- Sells the same mission packages as OrrenMashk: RSA, PIM, IPA
- Training & advisory: projects $5,000–$25,000, retainers from $2,500/mo, on-site $2,000–$2,500/day
- Buyers: federal installations; state, local, tribal and territorial agencies; critical infrastructure (water, power, data centers, ports); law enforcement, fire, emergency management; foreign OEMs entering the US

## What we do for them / with them
Nothing yet. Catalogued as a prospect in case we start driving business to them. They're a for-profit chasing DoD, police and similar buyers. Not part of Faith Lifeline (John David, 2026-11-09).

## Status
Prospect, identified. No action items.

## Open questions
- Is Daniel Peoples involved here too? He isn't named on the site.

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
- Website: https://heightenedsenses.net (capability statement, federal experience and how-to-buy pages not yet read)
- Contact: contracts@heightenedsenses.net · (910) 240-2901 · 187 Marina Wynd Way, Sneads Ferry, NC 28460

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — relationship → prospect, stage → identified; catalogued for possible referrals (DoD, police, etc.); not in Faith Lifeline; no action items. The OrrenMashk equipment conflict was dropped: John David says it isn't one (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): any work with Heightened Senses would run through GovBox, not F3.
