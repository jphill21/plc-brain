---
type: company
relationship: client
stage: active
industry: Software licensing risk advisory
website: https://www.softwarecontractsolutions.com
owner: "[[John David Phillips]]"
next_action: Call with Joel, Karen Evans, Gregg and JD on the DHS approach (Microsoft first)
next_action_due: 2026-11-30
last_touch: 2026-11-13
repo_client: blueflux_prospector/clients/scs
related: []
tags: [company]
---
# Software Contract Solutions

## Snapshot
Independent software-licensing risk advisory, founded 1999, Certified Woman Owned Business. Former vendor auditors (IBM, Microsoft, Oracle, SAP, Adobe, Salesforce). No reselling or vendor revenue — independence is the pitch.

## What we do for them / with them
Profile built 2026-11-02 from two pitch decks. Prospect sourcing not yet run.

## Status
Active client. We're SCS's non-exclusive outside sales agent, as Phillips Land and Capital DBA GovBox, under [[2026-11-06 Software Contract Solutions - Independent Sales Agent Agreement]]. We register accounts with SCS (CAR form) and earn commission on net revenue from them. SCS contact: Joel Dupzyk (signatory).

## Open questions
- Is the agreement signed? The copy on hand has blank signature lines and tracked changes.
- Final commission rate (the redline reads 10% → 15%) and term (12 → 24 months)?
- No target list, ICP document or sales workflow reviewed yet. These are still needed to tune the engine profile.
- Does the agreement cover government accounts? §3.1 is written around "non-IT-vendor companies", and the 2026-11-12 targets are all agencies (DHS, FEMA, MS, AR). File a CAR for each before handoff.
- Who retailors the Texas actuarial overview for other states and agencies?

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
- Repo: `blueflux_prospector/clients/scs/` (thesis: `grounding/SCS.md`)
- Capability statement, sole-source justification, actuarial overview: in `Docs/` (2026-11-13)
- Decks: `Desktop/SCS-Services Overview 2026.pdf`, `Desktop/SCS-Oracle Engagement 2026.pdf`

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
- 2026-11-09 — stage TBD → active; next action changed from "get a target list or ICP" (still open) to an internal meeting with Gregg. Filed the Independent Sales Agent Agreement dated 2026-11-06 as `draft` (unsigned copy with redlines) (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): terms agreed at 15%; DocuSign still unsigned. Gregg emailed Joel to get it signed; Joel called back and resent the document. Runs through GovBox.
- 2026-11-12 — Kickoff call with Joel ([[2026-11-12 SCS - GovBox Joel kickoff]]): SAM-led pitch; sole-source route preferred, actuarial as fallback; guaranteed-ROI managed service after a Microsoft 365 proof of concept. Targets: DHS and FEMA (window to about 2026-12-20), plus AR, LA, MS, AL, TN, GA. We research a pre-brief before every meeting. Next action → target list and pre-briefs, due 2026-12-20.
- 2026-11-13 — Joel sent the capability statement, refreshed sole-source justification and actuarial overview (Texas), filed under Docs. Guidance: lead with SAM for the DHS CIO.
- 2026-11-14 — Drafted the state pitch one-pager for Janet Mann, Gov. Landry and Sen. Harkins: [[SCS - State One-Pager]] (Claude Doc plus PDF snapshot). It needs Joel's OK on the proof points before it goes out.
- 2026-11-20 — PL&C members meeting ([[2026-11-20 Phillips Land and Capital - Members meeting]]): the agreement will be restated as "Phillips Land and Capital, LLC d/b/a GovBox" (the current agent name omits "LLC"). A W-9 with PL&C's new EIN goes to SCS (Gregg and John David).
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): the DocuSign is signed. Gregg says the agreement covers government accounts (compare §3.1, "non-IT-vendor companies"). [[Karen Evans]] (senior advisor to the DHS Secretary, ex-Microsoft consultant) is helping. The plan is to start with Microsoft, and the call is aimed at Monday 2026-11-30. Next action updated. The first-wave list (3–4 relationships) is still open.
