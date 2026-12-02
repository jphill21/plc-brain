---
type: company
relationship: internal
stage: active
industry: Nonprofit / disaster readiness
website: https://faithfriendsfamily.org
owner: "[[John David Phillips]]"
next_action: Publish the JIRR maps and 3D models to F3's ArcGIS Online and turn them into a finished deliverable for the City
next_action_due: 
last_touch: 2026-11-25
repo_client: blueflux_prospector/clients/f3
related: ["[[OrrenMashk Group]]"]
initiatives: ["[[Faith Lifeline]]"]
capabilities: []
tags: [company]
---
# F3 (Faith Friends and Family)

## Snapshot
501(c)(3) disaster-readiness nonprofit: weather alerts, readiness maps, volunteer training, a "Faith Lifeline". Starting on the Gulf Coast. Plans a Partner Network, a Marketplace, and a shared needs-and-capacity platform (CORD).

## What we do for them / with them
Built a list of the top ~100 U.S. disaster-response providers to invite into the Partner Network / Marketplace, with the best contacts at each. Partnership invitation, not a sale.

## Status
Active. John David is Director of Operations. Gregg Phillips is the authorizing official and program lead. Current focus: a live drone/mapping demo in New Orleans (see the 2026-11-09 meeting).

## Open questions
- Has the partner outreach list been sent? Who is sending it?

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
- Repo: `blueflux_prospector/clients/f3/` (thesis: `grounding/F3.md`)
- Outreach list: `blueflux_prospector/clients/f3/output/partner_outreach_list.csv`

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
- 2026-11-09 — OrrenMashk Group added as uncrewed systems lead for [[Faith Lifeline]]; Schedule A v1.5 (draft, 2026-11-06) filed under OrrenMashk and shows here via `parties`. Mentions of CORD, Survivor Reach and a St. Louis rollout recorded on the initiative.
- 2026-11-09 — relationship changed client → internal: John David is part of the F3 team (John David, 2026-11-09).
- 2026-11-09 — stage TBD → active; John David is Director of Operations; Gregg Phillips is authorizing official and program lead (John David). Next action: NOLA demo outreach, due 2026-11-12 ([[2026-11-09 OrrenMashk Group - Hasty notice demo planning]]).
- 2026-11-10 — Gregg described F3 on the Rehinged call: started in 1993 as Faith and Families, rebranded F3; an F3.now app; a RAG/LLM answering simple to sophisticated FEMA, funding and purchasing questions; working with Esri/ArcGIS on a digital ecosystem; a convening module from small-town mayors to state emergency managers; possibly a marketplace. Biggest open problem: how to recruit and reach these people. He sees a Market Pulse-style recurring brief for emergency management (~$500B ecosystem) as the answer. Avi has done F3/FEMA work part-time ([[2026-11-10 CoverMe - Rehinged working session 1]]).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): F3 is a 501(c)(3); people can be on its payroll; John David would lead aerial intelligence, Taylor another role. F3's six faith-based groups meet in St. Louis on 2026-11-20; Gregg wants the NOLA footage (LiDAR on ArcGIS) to show them. Possible F3 deals: OrrenMashk, ITDRC, Retrieve Medical. Keep F3 deals separate from GovBox deals. F3's conversational LLM assistant is in development.
- 2026-11-14 — Harvested from the F3 Claude Code session (2026-10-14 to 2026-11-04): the partner list grew to 255 companies and 438 contact rows (`blueflux_prospector/clients/f3/output/`).
  - Regional debris contractors and monitors come from state pre-qualified and bid-ranking lists (NC, MS, AL, Pinellas County FL). Louisiana, Texas, Georgia and the rest of Florida aren't done yet. Federal award data didn't help, because FEMA reimburses local contracts.
  - Nonprofits checked against the National VOAD directory (81 members) and IRS records. SBP is now Strongward. ToolBank USA was found and fits the equipment marketplace.
  - New segment: equipment makers (STIHL, Husqvarna, Deere and 30 others) for a discounted marketplace. Only 15 of 33 have a contact. STIHL sells through independent dealers, so a discount likely needs a dealer or foundation program.
  - The first list (171 companies) was largely from Claude's own knowledge, not a ranked data source (asked 2026-11-04).
- 2026-11-13 — NOLA demo done: OrrenMashk and Gregg surveyed several JIRR drainage and sewer sites. SOW filed: F3 offers aerial documentation of up to three City-designated sites at no cost, with products on F3's ArcGIS Online ([[2026-11-13 F3 - SOW]]). Next action replaced (the Mayor/Governor outreach is done). The new one combines Gregg's St. Louis goal (2026-11-11 kickoff) with the SOW's rule of no release without City approval (John David, 2026-11-16).
- 2026-11-16 — JIRR products received from OrrenMashk: maps and 3D models for RR403 and RR402. To be published on F3's ArcGIS Online for the City and "General Mahfouz's team" ([[2026-11-16 OrrenMashk - JIRR aerial products delivery]]).
- 2026-11-16 — Priority set by John David: get the JIRR products into ArcGIS and turn them into a deliverable. That's now the next action (no due date given). It replaces my St. Louis next action. Paul, the City contact, added as [[Paul (City of New Orleans)]] (John David).
- 2026-11-25 — F3 platform update ([[2026-11-25 OrrenMashk Group - F3 platform update]]): four parts — Comms (with the "Common Ground" sandbox; a Cloudflare FedRAMP tunnel; Anthropic talks), Academy (Absorb LMS), Intel (the F3 disaster LLM, launched 2026-11-25) and Marketplace. Gregg approved a debris-scoring algorithm. The church emergency-comms guide goes out today. State Department is a possible overseas buyer. The JIRR SOW went to the City as drafted (John David, [[2026-11-25 Internal - BD pipeline review]]); SOW status → sent. last_touch → 2026-11-25.
- 2026-12-02 — OrrenMashk proposed an aerial mesh-node delivery service for F3's comms network: F3 owns the network and devices at churches; OrrenMashk places nodes by drone and trains users. F3 is asked to pick the Phase 2 pilot community (Apr–May 2027) ([[2026-11-26 OrrenMashk - Aerial mesh node delivery concept brief v0.3]]).
- 2026-12-02 — OrrenMashk returns to New Orleans 12-15/16 to re-fly the JIRR sites with lidar and a ground scan; the FAA says mapping is ready for 2027, while delivery needs Part 135 (6–12+ months). MCA and Schedule A targeted for signing before 12-15. Call with Buck on Dec 8 or 9 ([[2026-12-02 OrrenMashk - FAA pathway, NOLA return and agreement update]]).
