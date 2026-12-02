---
type: company
relationship: partner
partner_role: Aerial intelligence / uncrewed systems lead (Faith Lifeline)
stage: active
industry: Defense & disaster-response services / uncrewed systems
website: https://orrenmashk.com
owner: "[[John David Phillips]]"
next_action: Sign the MCA and Schedule A (data-ownership language) before the NOLA return; flights 2026-12-16 with lidar and ground scan
next_action_due: 2026-12-15
last_touch: 2026-11-25
repo_client:
related: ["[[F3 (Faith Friends and Family)]]", "[[Heightened Senses]]"]
initiatives: ["[[Faith Lifeline]]"]
capabilities: [uas-multirotor, uas-fixed-wing-mapping, thermal-imaging, photogrammetry, orthomosaic, elevation-models, gis-hosting, airspace-coordination, faa-bvlos-waiver, conops-planning, readiness-exercises, operator-training, mesh-comms, c-uas-red-team, threat-assessment]
created_by: claude
tags: [company]
---
# OrrenMashk Group

## Snapshot
OrrenMashk Group, Inc. — Veteran-led Delaware C-corp, Sneads Ferry, NC. CEO
[[Paul Chambers]] (ret. USMC GySgt, CI/HUMINT background) and COO
[[Daniel Peoples]] (USMC and Army veteran, aviation). Counterintelligence-
informed threat work, ISR doctrine, operator training, and disaster-response
coordination. Their site says they "do not sell products" or resell platforms.

- CAGE 18U68 · UEI VFYHAKCHFMJ4 · SAM active (self-reported) · Primary NAICS 541330 (also 541715, 541690, 611430, 541370, 561621) · Primary PSC R425
- No SDVOSB/VOSB or other set-aside certification is stated anywhere. "Veteran-led" is a self-description.
- Past performance on the site: one item, facilitating a multi-vendor counter-UAS demo for a state Army National Guard element.

## What we do for them / with them
They're the **uncrewed systems lead for F3's Faith Lifeline**: aerial
intelligence (drone imaging, thermal, wide-area mapping), the operating plan to
stand that capability up, and activation crews for live disasters. The
commercial terms are in [[2026-11-06 OrrenMashk Group - Schedule A v1.5]],
a draft addendum to their Master Consulting Agreement with F3.

### What they bring (from Schedule A + website)
| Area | Specifics |
|---|---|
| Aircraft | OrrenMashk-owned Blue UAS-listed multirotor with RGB **and thermal**; VTOL fixed-wing mapping aircraft with high-res RGB survey payload and PPK positioning |
| Output | 1,500–2,500 acres/day per fixed-wing cell (up to ~6,000 in good conditions) with same-day orthomosaics; 5–15 multirotor recon sites/day |
| Data | Orthomosaics and elevation from photogrammetry; hosted as ArcGIS Online services for F3 and partners; lands in CORD |
| Planning | Concept of operations, airspace access and emergency authorization pathway, mobile command node spec, operator plan, FAA BVLOS waiver prep |
| Readiness | Tabletop + field exercises; operator training (NCUTC-aligned) |
| Field | Satellite internet + portable power kit; mesh network concepts; ground/surface delivery-partner coordination (by amendment) |
| Other (website) | CI/HUMINT threat work, C-UAS red teaming and perimeter awareness, infrastructure inspection and digital twins |

**Not offered, as far as either source says: LiDAR.** Elevation comes from
photogrammetry, not a LiDAR payload. If F3 or a funder needs LiDAR
specifically, ask them.

## Status
Schedule A v1.5 dated 2026-11-06, marked "draft for discussion", distributed to
F3 principals and counsel. Nothing authorized yet as far as we know.

## Open questions
- Is the Master Consulting Agreement signed? Schedule A only takes effect through it, and its effective date starts the 12-month price hold.
- LiDAR: do they have or plan it? (Not in Schedule A or on the website.)
- Blue UAS listing is claimed in Schedule A but not on their site — confirm the specific aircraft if a federal funder will care.
- Who is the veteran-operated OSINT provider in line 5.3?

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
FROM "30 Meetings" OR "10 Companies"
WHERE !completed AND (contains(companies, this.file.link) OR company = this.file.link)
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
- Website: https://orrenmashk.com (capability statement PDF linked there, not yet saved)
- Contacts: ops@ (operations), partners@ (teaming, NDAs, SBIR) — @orrenmashk.com

## Log
- 2026-11-09 — note created from Schedule A v1.5 (2026-11-06) and orrenmashk.com. Stage set to `negotiation` because Schedule A is a draft for discussion.
- 2026-11-09 — John David approved adding OrrenMashk as a separate prospector-engine client for their own lead gen (engine profile not built yet).
- 2026-11-09 — linked [[Heightened Senses]] (same operators, per John David). Possible conflict: OrrenMashk writes F3's equipping options (3.1b) while Heightened Senses resells equipment.
- 2026-11-09 — call with Buck, Daniel, Gregg and John David: plan a hasty-notice drone/mapping demo (Pix4Dcatch) on an outstanding Katrina FEMA sewer project in New Orleans, targeted for 2026-11-12 ([[2026-11-09 OrrenMashk Group - Hasty notice demo planning]]). Stage stays `negotiation`.
- 2026-11-09 — stage negotiation → active; Master Consulting Agreement still being drafted; owned and run by Buck Chambers and Daniel Peoples (John David).
- 2026-11-09 — the Heightened Senses equipment conflict noted above is dropped; John David says it isn't one.
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): Master Consulting Agreement is done, waiting on a start date (no longer drafting). NOLA demo is free ahead of signing; OrrenMashk will be named if it advances; Buck has two drones ready. The deal with OrrenMashk sits under F3; any outside deals we help them land go through GovBox as a separate deal. St. Louis answered: F3's six faith-based groups meet 2026-11-20.
- 2026-11-13 — NOLA demo flown: OrrenMashk's team and Gregg surveyed several JIRR (Joint Infrastructure Recovery Roads) drainage and sewer sites in New Orleans, under a no-cost SOW from F3 to the City ([[2026-11-13 F3 - SOW]]). Next action set from the SOW's 72-hour deliverables; the MCA start date is still open. last_touch → 2026-11-13 (John David, 2026-11-16).
- 2026-11-16 — Buck delivered the JIRR products: orthomosaics (GeoTIFF, ~0.7–1 cm/px) and textured 3D models for two sites, RR403 (Clouet & Abundance) and RR402 (Peach & General Ogden), via Google Drive. Photo and video still uploading. Next action updated ([[2026-11-16 OrrenMashk - JIRR aerial products delivery]]).
- 2026-11-25 — F3 platform update with Buck ([[2026-11-25 OrrenMashk Group - F3 platform update]]): the Academy is added to the agreement about to be signed. The lawyers are adding a paragraph on footage ownership; matchmaker-only deals are "non-partner deals" with no F3 ownership. OrrenMashk gets an ArcGIS Creator license and access to the F3 LLM. Buck suggested about $50 mesh devices for churches and will send pricing. Brian (Nine Line Aerial Media) may redo the NOLA zones with AR on a weekend. last_touch → 2026-11-25.
- 2026-12-02 — Buck sent a concept brief (v0.3, 2026-11-26, proprietary to F3) proposing that OrrenMashk lead aerial delivery of MeshCore mesh nodes for F3's comms network. Four gated phases: a bench test Dec–Jan at OrrenMashk's cost, aerial trials Feb–Mar, a community pilot Apr–May chosen by F3, readiness from June 2027. OrrenMashk contracts directly with buyers; F3 owns the network and hardware. Daniel Peoples leads the mesh work. Buck asks which devices John David has installed and on which system. No field changes; send date not on file ([[2026-11-26 OrrenMashk - Aerial mesh node delivery concept brief v0.3]]).
- 2026-12-02 — Buck's update ([[2026-12-02 OrrenMashk - FAA pathway, NOLA return and agreement update]]). FAA Flight Standards meeting: mapping and recon under Part 107 is available now; supply delivery for compensation needs Part 135, 6–12 months after picking an aircraft already reviewed for package delivery; each operating area reviewed separately, starting on the Gulf Coast. F3 not named. NOLA return: on site 12-15, fly 12-16 at RR403/RR402, adding lidar and a ground scan against the 11-13 baseline. He wants the MCA and Schedule A signed before then; data ownership still open. Buck is now Wounded Warrior Project's Warrior Advocate Leader for NC, meeting members of Congress through 2029. Gregg offered call times Dec 8–9. Next action replaced the overdue JIRR publishing item (due 2026-11-16); whether that publishing happened isn't on file.
