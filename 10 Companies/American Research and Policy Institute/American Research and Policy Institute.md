---
type: company
relationship: client
stage: active
industry: Nonprofit / policy research; federal contracting (DHS)
website: https://arapi.org
owner: "[[John David Phillips]]"
next_action: Follow-up call with DHS (Karen Evans, the OB3 budget lead, ICE/HSI owner) with Dave on the line; Dave sends the supporting bill language first
next_action_due: 2026-11-30
last_touch: 2026-11-24
repo_client:
related: []
initiatives: []
capabilities: [policy-research, medicaid-research, gsa-schedule, supply-chain-analytics, predictive-analytics, federal-proposals]
created_by: claude
tags: [company]
---
# American Research and Policy Institute

## Snapshot
ARPI: "a not-for-profit academic research and policy organization based in Washington, DC" that partners with academics and practitioners on peer-reviewed research. Runs the Consumer Driven Health Care Institute (cdhci.org, founded 2004). Site navigation lists a **GSA Schedule**.

- Relevant research: "The Potential Savings of Using Predictive Analytics to Staunch Medicaid Fraud" (2016); "U.S. Medicaid Managed Care Markets" (2012)
- No leadership, board or staff named on the site

## What we do for them / with them
Client, on different terms from our other clients: we're working with them to get started on a federal contract, and we have a contract with them (not on file yet).

### The live pursuit: DHS fentanyl supply-chain analytics
| | |
|---|---|
| Program | Advanced Supply Chain Mapping & Predictive Analytics for fentanyl trafficking networks (pilot/demonstration) |
| Customer | DHS: CBP, HSI, I&A; integration with HSI's RAVEN platform |
| Value | $8.5M per year (one-pager); $17M–$19M over two years in the proposal (it also says $16M–$19M in one place) |
| Period | 24 months, FFY 2027–2028 |
| Vehicle | SBA 8(a) sole-source through a Native Hawaiian Organization (NHO) partner; BPA/IDIQ named as an alternative. Firm-fixed-price |
| Team | ARPI (lead); Auburn University and University of Alabama (academic partners); Ethos Decision Insights (EDI, technology partner, with DOE rare-earth supply-chain past performance) |
| PIs | David Randall, Ph.D. (strategy & policy); Victor Pimentel, Ph.D. (operations & revenue analytics); Donovan Fuqua, Ph.D. (predictive analytics & ML) |
| Docs | [[2026-10-13 ARPI - DHS Proposal (draft)]] · [[2026-10-19 ARPI - DHS Program Summary]] |

## Status
Live pursuit with DHS and the House Homeland committee; aiming to land before the Dec 20 shutdown.

## Open questions
- Our contract with ARPI: get it on file. What are our role and terms?
- **The NHO 8(a) sole-source path may not work at DHS (INFERRED).** As far as I know, the "no dollar ceiling" sole-source authority for NHO-owned 8(a) firms applies to DoD contracts only (FAR 19.805-1). Tribes and Alaska Native Corporations have it at any agency. At DHS, an NHO firm would face the normal 8(a) competition threshold, which is far below $8.5M. Also, the award goes to the 8(a) firm, not to ARPI, a 501(c)(3). Have counsel or the NHO partner confirm before this goes further.
- **The one-pager and the proposal contradict each other.** The one-pager says "all public data" and "no certification gatekeeping". The proposal fuses internal DHS data (SEACATS, HSI case files, I&A intelligence) and runs a FedRAMP-aligned environment. A DHS reader will notice.
- **Budget figures vary:** $16M–$19M vs $17M–$19M, and $8M–$9.5M vs $8.5M–$9.5M per year. The technology partner is EDI on page 1 but "ARPI Partner Organizations" on page 13. Page 13 also has a typo ("The propose ARPI…").
- Which NHO is the partner?
- **The website looks neglected or compromised:** gambling-site spam in several languages on the homepage, "lorem ipsum" placeholder pages, footer copyright 2023. It matters more now that ARPI is the lead on a federal proposal. Do they know?
- Federal work: does ARPI belong under GovBox? (INFERRED)
- Their 2016 Medicaid-fraud analytics paper lines up with CaseVue. Is that a second thread?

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
- Website: https://arapi.org · Consumer Driven Health Care Institute: https://cdhci.org
- Contact: info@arapi.org · (202) 558-6364 · Suite 700, 1250 Connecticut Ave NW, Washington, DC 20036

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — relationship → client, stage → active: we're helping ARPI start a federal contract, and we have a contract with them (not yet on file). Next action: internal meeting with Gregg. Logged the DHS fentanyl supply-chain proposal (draft 2026-10-13) and program summary (2026-10-19) (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): we have a signed deal (copy coming from Gregg). Gregg says the vehicle has a ~$150M ceiling against ~$18M total, so the DoD-only concern doesn't apply; the priming 8(a) firm and the document contradictions are not ours to manage. Gregg met ODNI this morning (INFERRED) for buy-in. ARPI hired a former Democratic congressman from Virginia (House Appropriations) as lobbyist from January to protect funding appropriated to DHS through 2029. Runs through GovBox.
- 2026-11-12 — Gregg pitched ARPI and SCS to the new DHS CIO (ex-DOGE); the CIO said yes to ARPI, though he asked more questions about SCS (Gregg, [[2026-11-12 SCS - GovBox Joel kickoff]]; confirmed ARPI by John David).
- 2026-11-20 — PL&C members meeting ([[2026-11-20 Phillips Land and Capital - Members meeting]]): confirmed ARPI is already under GovBox (Phillips Land and Capital, LLC).
- 2026-11-24 — Gregg's update call with Dave ([[2026-11-24 ARPI - DHS pursuit update]]): about 2026-11-17 Gregg met DHS, where Karen Evans is routing the program from the OB3 budget lead to ICE/HSI. About 2026-11-18 he met Chairman Garbarino and committee chief of staff Kaylee Joyce. DHS found no defining language in the bill, and ARPI confirmed it never got into that appropriation; Dave is sending supporting language from other bills. The NHO 8(a) partner has worked with 3+ DHS contracting officers. Next action → DHS follow-up call, about 2026-11-30 (INFERRED date). last_touch → 2026-11-24.
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): "Katie and Dale" are Sen. [[Katie Britt]] and Rep. [[Dale Strong]] (Alabama), the DHS appropriators in the Senate and House. Gregg says the money exists, appropriated through 2029 in the reconciliation bill (OB3), but the language is poorly written and hard to link to ARPI; Dave is sending a copy. This corrects my 2026-11-24 note that there was no appropriation. The DHS follow-up isn't set yet. A signed ARPI contract exists but isn't in the vault. Status section updated (approved by John David).
