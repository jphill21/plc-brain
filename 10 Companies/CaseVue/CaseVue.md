---
type: company
relationship: client
stage: active
industry: Government / Medicaid & SNAP program integrity
website: https://casevue.com
owner: "[[John David Phillips]]"
next_action: "Arkansas: get the call set with the head of eligibility (one of Sec. Mann's deputies)"
next_action_due:
cadence: 1–2 hrs/week
last_touch: 2026-11-14
repo_client: blueflux_prospector/clients/casevue
related: ["[[CoverMe]]"]
tags: [company]
---
# CaseVue

## Snapshot
Same founders and technology as CoverMe, sold to government: state Medicaid/SNAP agencies, program-integrity units and large counties. The pitch is lower payment error rates and improper payments. H.R. 1 is the market driver.

## What we do for them / with them
Agency sourcing across 50 states + DC, an analyst-curated director list (`contacts/contacts.csv`), and proposals.

## Status
Active client, owned by Gregg Phillips (he owns both CaseVue and CoverMe). Contacts: Gregg Phillips, Taylor Phillips, Avinash (Avi) Krishna Kumar (same as CoverMe; keep the brands separate). Building the contact list for all states. Kept out of GovBox for now because CaseVue isn't really operating yet. Standing 1–2 hours a week.

## Open questions
- The client's sales workflow document hasn't been reviewed yet; verticals and titles are provisional until it is.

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
- Repo: `blueflux_prospector/clients/casevue/` (thesis: `grounding/CASEVUE.md`)
- Proposals kit: `Desktop/casevue_proposals/`

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
- 2026-11-09 — stage TBD → active; next action changed from "review the sales workflow document" (still an open question) to building the all-states contact list; cadence 1–2 hrs/week; contacts Gregg, Taylor, Avi; not in GovBox for now since it isn't operating yet (John David).
- 2026-11-09 — Gregg Phillips owns CaseVue and CoverMe (John David).
- 2026-11-14 — Harvested from the FindRFP/CaseVue Claude Code session (2026-09-15 to 2026-11-14); details in the doc notes:
  - Brand rule (John David, 2026-09-17): CoverMe Services is the company, CaseVue is the product. Letters go out on CoverMe letterhead.
  - Arkansas: letter sent to [[Janet Mann]] dated 2026-09-29, $19,500 ([[CoverMe - Arkansas DHS Demonstration Proposal - 2026-09-29]]). The dinner went well and she wants more: verification, all Medicaid categories plus SNAP, demo in a week, implementation in a month, with Discern Science and Clearspeed in the verification gate. Status memo for Gregg 2026-11-14 ([[Arkansas DHS Demonstration - STATUS for Gregg - 2026-11-14]]); John David believes we're close to a deal.
  - Louisiana: letter to [[Jeff Landry|Gov. Landry]] to pass to LDH Sec. [[Bruce Greenstein]], dated 2026-09-30, $29,500 ([[CoverMe - Louisiana Demonstration Proposal - 2026-09-30]]).
  - Ohio: task force position letter and ODM demonstration letter drafted 2026-11-04, unsent ([[CoverMe - Ohio letters (drafts) - 2026-11-04]]).
  - Contact list built: 51 state Medicaid directors (Stateside, updated 2026-06-01), 37 with email, in `blueflux_prospector/clients/casevue/contacts/contacts.csv`. The push goes out by email (John David). Hunter verification of the rest is pending. So the old next action is done.
  - FindRFP: 53 items across 9 digests (2026-09-16 to 09-28), none relevant to CaseVue; the feed stopped 09-28. A keyword rebuild is proposed in `casevue_proposals/knowledge/rfp-search-profile.md` but not applied.
  - A proposal-letter skill now lives in `casevue_proposals/.claude/skills/proposal-letter/`.
- 2026-11-14 — next_action: built the all-states contact list → Arkansas pricing and scope decision (Claude, from the status memo).
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): Arkansas is waiting on a call to be set up with the head of eligibility, one of [[Janet Mann]]'s deputies at Arkansas DHS. Next action updated.
