---
type: company
relationship: partner
partner_role: Equity partner (likely)
stage: discovery
industry: AI for businesses ("front door"); suits law firms
website: 
owner: "[[John David Phillips]]"
cadence: Weekly call, Wednesdays 2 p.m. CT
next_action: "Weekly call: Gregg demos his systems and brings a first customer-targeting pass"
next_action_due: 2026-12-02
last_touch: 2026-11-24
repo_client:
related: []
initiatives: []
capabilities: []
created_by: claude
tags: [company]
---
# UnitedAI

## Snapshot
A front door to AI for businesses, with a flavor that suits law firms (John David, 2026-11-25). Founded by [[JD Walker]]; [[Darnald (UnitedAI)]] built the current product. No public website found yet.

## What we do for them / with them
Partner. A call this week will likely result in Phillips Land and Capital taking equity in the product.

## Status
Partner, discovery. Call with JD later this week.

## Open questions
- Equity terms: what stake, for what contribution (BD, capital, distribution)?
- Website and product materials?
- Does it fit a line of business under Phillips Land and Capital? Note SCS agreement §4.4: UnitedAI looks unrelated to software-licensing advisory, so likely no conflict. (INFERRED)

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
-

## Log
- 2026-11-09 — note created from John David's list (no website found).
- 2026-11-09 — relationship → partner, stage → discovery. A back office for lawyers, built by attorneys, developed by JD Walker. Next: call this week (due 2026-11-13), likely leading to Phillips Land and Capital equity (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): PL&C gets one-third. Partners: JD Walker, Chris ("Peanut"), and possibly a law-school dean (likely Samford, INFERRED). They expect GovBox-style help and tech advisory; Gregg has seen the product work. Legal-focused; possibly sold through GovBox. Tiers: Starter, Growth, Enterprise. Gregg texted John David their documents and website.
- 2026-11-20 — PL&C members meeting ([[2026-11-20 Phillips Land and Capital - Members meeting]]): UnitedAI "will go in there for sure," so the one-third stake is held by Phillips Land and Capital, LLC.
- 2026-11-20 — Meeting transcript: the UnitedAI stake is put at about $10,000 as an initial value (INFERRED meaning of the figure).
- 2026-11-24 — Formation call ([[2026-11-24 UnitedAI - Formation and next steps]]): Wyoming LLC waiting on its EIN, then files as a foreign entity in Alabama (the principal place of business). Chris checks whether PL&C can hold Gregg's interest. The founder pitched it as AI for small businesses, and Gregg added a government angle (SAM.gov, subcontracting, AI for FEMA call centers, SBA). Weekly calls Wednesdays at 2 p.m. CT. next_action → Gregg's demo and first customer-targeting pass, due 2026-12-02. last_touch → 2026-11-24. Stage stays discovery.
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): founder confirmed as [[JD Walker]]. UnitedAI is a front door for businesses with a law-firm flavor, not only a legal back office; Snapshot and industry updated (John David). [[Darnald (UnitedAI)]] is the de facto CTO and built the current product. Chris's last name is Meigs (unconfirmed). John David sent Chris the Alabama address on 2026-11-24 and takes SAM.gov and the CAGE code once the EIN arrives (no date). Weekly calls start 2026-12-02; Gregg shows Darnald the F3 LLM.
