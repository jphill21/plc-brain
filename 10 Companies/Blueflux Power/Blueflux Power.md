---
type: company
relationship: client
stage: paused
industry: Energy / on-site power
website: 
owner: "[[John David Phillips]]"
next_action: John David to check in post-election and invite their COO onto Gregg's Patriot Games podcast (20–30 min Zoom)
next_action_due:
last_touch: 2026-11-11
repo_client: blueflux_prospector/clients/blueflux
related: []
tags: [company]
---
# Blueflux Power

## Snapshot
Grid-optional, modular on-site power: the 10 MW AdaptiveNode "powered shell", 48V HFDC common-rail architecture, and the multi-fuel Smart Active Alternator. Targets data centers, ports and logistics hubs, and municipalities and college towns whose grids are constrained.

## What we do for them / with them
Prospect sourcing through the engine, which started as Blueflux's own tool and is still its reference client. Includes the power-economics signals and data-center to host-city linking.

## Status
Gone stale (stage `paused`). Already well catalogued. A follow-up call needs scheduling to see if there's anything still there.

## Open questions
- Who on Blueflux's side is the BD owner, and what happens to leads after Apollo?
- Is there a live Signal agent downstream yet?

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
- Repo: `blueflux_prospector/clients/blueflux/` (thesis: `grounding/BLUEFLUX.md`)

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
- 2026-11-09 — stage TBD → paused (gone stale); next action: schedule a follow-up call to see if anything is still there (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): Gregg wants a post-election status update and their COO (Scott or Steve, the technical person) on his podcast to raise awareness in target states.
- 2026-11-12 — Gregg on the SCS call: "we might get paid by Blueflux in two years"; SCS deals close faster, so they get priority, without slow-playing Blueflux ([[2026-11-12 SCS - GovBox Joel kickoff]]).
