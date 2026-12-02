---
type: initiative
status: active
lead: "[[F3 (Faith Friends and Family)]]"
owner: "[[John David Phillips]]"
next_action: Publish the JIRR maps and 3D models to F3's ArcGIS Online and turn them into a finished deliverable for the City
next_action_due: 
created_by: claude
tags: [initiative]
---
# Faith Lifeline

## What it is
F3's disaster-response effort: the "Faith Lifeline" that sits alongside the
standard disaster lifelines, a Partner Network of faith, community, public
and business partners, a Marketplace matching needs to providers, and CORD,
the shared needs-and-capacity platform. Starting on the Gulf Coast / South,
with a **St. Louis rollout** referenced in OrrenMashk's Schedule A.
More partners will be added over time.

## Who's involved
| Company | Role in this initiative |
|---|---|
| [[F3 (Faith Friends and Family)]] | Lead. Owns the program, CORD, Survivor Reach, partner network. Contact: [[Gregg Phillips]] |
| [[OrrenMashk Group]] | Uncrewed systems lead: aerial intelligence, imaging, mapping, activation crews (Schedule A, draft) |
| F3 GIS & field-application team | Receives aerial products into CORD (named in Schedule A §2.1; who they are isn't on file) |
| [[ITDRC]] | **Candidate.** Disaster connectivity, IT equipment, GIS volunteers. Preliminary meeting 2026-11-09; in-person next |
| [[Retrieve Medical]] | **Candidate.** Portable medical records so people in emergencies have everything in place. Intro meeting held; no next steps yet |
| Funders (donors, grants, agencies) | Fund capital equipment and activations (Schedule A §6). None named yet |

```dataview
TABLE WITHOUT ID file.link AS Company, relationship AS Relationship, stage AS Stage, capabilities AS Capabilities
FROM "10 Companies"
WHERE type = "company" AND contains(initiatives, this.file.link)
```

## Workstreams
- **Aerial intelligence** — OrrenMashk. Program design (3.1), St. Louis demo (3.2), readiness exercise (3.3), BVLOS waiver (3.4).
- **Partner network** — top ~100 disaster-response providers to invite (`blueflux_prospector/clients/f3/output/partner_outreach_list.csv`).
- **Funding** — the command node, trailer and any owned fleet are excluded from OrrenMashk's pricing and need donor, grant or agency money.

## Contracts across the initiative
```dataview
TABLE WITHOUT ID file.link AS Contract, company AS Company, parties AS Parties, status AS Status
FROM "10 Companies"
WHERE type = "contract" AND (contains(initiatives, this.file.link) OR contains(parties, this.lead))
```

## Open questions
- Who are F3's authorizing official and program lead (Schedule A refers to both)?
- ~~What's the St. Louis rollout, and when?~~ Answered 2026-11-11: F3's six large faith-based groups meet in St. Louis on Friday 2026-11-20; the plan with Buck was to roll out there. Gregg wants the NOLA footage (LiDAR on ArcGIS) to show them. They may not let outsiders attend.

## Log
- 2026-11-09 — created; OrrenMashk added from Schedule A v1.5.
- 2026-11-09 — name confirmed; F3 is internal, John David is on the team (John David).
- 2026-11-09 — Gregg Phillips confirmed as F3's authorizing official and program lead. The St. Louis rollout is unknown to John David (it comes from Schedule A 3.2). New near-term demo: New Orleans, Katrina FEMA sewer project, targeted 2026-11-12 ([[2026-11-09 OrrenMashk Group - Hasty notice demo planning]]).
- 2026-11-11 — NOLA demo free ahead of signing, waiting on New Orleans' permission; OrrenMashk's MCA is done, waiting on a start date; St. Louis answered (above) ([[2026-11-11 Internal - Kickoff with Gregg]]).
- 2026-11-13 — First live flight: OrrenMashk and Gregg surveyed several New Orleans JIRR drainage and sewer sites under a no-cost F3 SOW ([[2026-11-13 F3 - SOW]]). Ground-level trench scanning (RTK terrestrial capture) is listed as a follow-on (John David, 2026-11-16).
- 2026-11-16 — First aerial products delivered: two JIRR sites mapped (orthomosaic + 3D). Publishing to F3's ArcGIS Online is pending ([[2026-11-16 OrrenMashk - JIRR aerial products delivery]]).
- 2026-11-16 — Next action: get the JIRR products into ArcGIS and turn them into a deliverable for the City (John David).
- 2026-12-02 — Possible new workstream, mesh comms: OrrenMashk's concept brief for drone-placed MeshCore nodes, in phases from a Dec 2026 bench test to hurricane-season readiness in June 2027 ([[2026-11-26 OrrenMashk - Aerial mesh node delivery concept brief v0.3]]).
- 2026-12-02 — FAA read: aerial mapping and recon is the ready capability for the 2027 season; drone delivery needs Part 135 and a review per area, starting on the Gulf Coast. NOLA re-fly 12-16 with lidar and a ground scan ([[2026-12-02 OrrenMashk - FAA pathway, NOLA return and agreement update]]).
