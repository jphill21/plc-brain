---
type: company
relationship: client
stage: negotiation
industry: 
website: https://shingle-x.com
owner: "[[John David Phillips]]"
next_action: Gregg calls Bert to catch up on where the agreement stands
next_action_due: 2026-11-25
last_touch: 2026-11-14
repo_client: blueflux_prospector/clients/shinglex
related: []
tags: [company]
---
# Shinglex

## Snapshot
ShingleX. CEO [[Bert Davi]]; also [[Enrique Herrera]]. Product not yet described in the vault. It needs FDA clearance, so it's likely a medical product. (INFERRED)

## What we do for them / with them
Getting ShingleX to where the VA can buy from them: ultimately, onto the "list" the VA purchases from.

### VA pathway: progress
- [x] Registered in SAM.gov with a CAGE code (done by John David)
- [ ] Bert sends John David the FDA information
- [ ] Letter to the VA showing ShingleX is cleared through the FDA
- [ ] Meet one of Gregg's contacts in DC to advance it
- [ ] On the VA's purchasing "list" (which list, e.g. a VA Federal Supply Schedule contract, is to be confirmed by research)

## Status
Client, agreement still being worked through (stage `negotiation`). Next: internal meeting with Gregg on the VA letter and how to move next.

## Open questions
- What exactly is the product, and what's ShingleX's website?
- Agreement terms with ShingleX: what's being negotiated?
- Which VA "list" is the target, and what does getting on it take? (Research needed.)
- Federal sale to the VA: belongs under GovBox? (INFERRED)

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
- Repo: `blueflux_prospector/clients/shinglex/` (template only)

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
- 2026-11-09 — relationship → client, stage → negotiation (agreement still being worked through). Contacts Bert Davi (CEO), Enrique Herrera. SAM.gov CAGE code registration done. Next: FDA info from Bert → VA letter → DC meeting via Gregg's contact → VA purchasing list. Next action: internal meeting with Gregg (John David).
- 2026-11-09 — VA purchasing-list research requested; waiting on the product description, website and FDA info ([[2026-11-09 John David Phillips - VA purchasing list pathway]]).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): terms agreed, not yet signed; target end of this week. Bert visited 2026-11-11 with an FDA development, now under review with Gregg (details in the meeting note, kept out of this profile for now at John David's request). Gregg wants Bert's IP documentation and expects Bert to contribute cash. Runs through GovBox.
- 2026-11-14 — Harvested from the ShingleX Claude Code session (2026-10-19 to 2026-11-14):
  - Product: an OTC shingles cream sold on Amazon. The federal play is VA wound care (burns, bed sores, diabetic foot), using the cream combined with a fabric that acts like a skin graft. Made in the USA. The VA spends about $2B a year on wound care; the owners think they could halve it.
  - SAM.gov: UEI obtained and registration submitted; the Entity Administrator role is still unresolved ([[ShingleX - SAM.gov registration record]]).
  - FDA: going for a 510(k), intact skin first, with K242406 as the predicate. Plan PDF made for the team ([[ShingleX - 510(k) Plan]]). The VA indications need a second submission later.
  - Website set to https://shingle-x.com.
- 2026-11-20 — PL&C members meeting ([[2026-11-20 Phillips Land and Capital - Members meeting]]): the agreement still needs to be signed, and it will sit under GovBox (Phillips Land and Capital, LLC d/b/a GovBox).
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): no agreement signed and no proposal sent. Gregg will call Bert today to find out where it stands. Next action updated. Stage stays negotiation.
- 2026-11-30 — Gregg cited the skin-mesh deal to Rob as an example of what we're doing, with John David on SAM.gov and the listings ([[2026-11-30 Phillips Land and Capital - Partnership with Rob Crousure]]; INFERRED that this is ShingleX). No field changes.
