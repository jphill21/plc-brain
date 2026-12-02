---
type: company
relationship: client
stage: active
industry: Healthcare / revenue cycle
website: https://cover.me
owner: "[[John David Phillips]]"
next_action: Revisit the Rehinged proposal and month-1 payment in the new year (Gregg postponed it)
next_action_due: 2027-01-01
cadence: 1–2 hrs/week
last_touch: 2026-11-10
repo_client: blueflux_prospector/clients/coverme
related: ["[[CaseVue]]", "[[RehingedAI]]"]
tags: [company]
---
# CoverMe

## Snapshot
Scores an applicant's eligibility and payer risk at the moment of decision. Sells to hospitals and nursing homes; the pitch is less bad debt and uncompensated care.

## What we do for them / with them
Prospect sourcing from CMS public data (hospital and nursing-home seeds for every state), contact discovery, and campaign drafting.

## Status
Active client. Owned by Gregg Phillips; whether that ownership comes into Phillips Land and Capital is undecided, so it stays a client for now. Contacts: Gregg Phillips, Taylor Phillips, Avinash (Avi) Krishna Kumar. Prospect list is being built. No set dates, but 1–2 hours a week so we're ready when they are.

**Rehinged engagement (proposed 2026-11-09, valid through 2026-11-23):** Full Build of CoverMe's market plus a month-to-month Revenue Engineer engagement aimed at CoverMe 3.0, an agent-based rebuild. $8,000 month 1, $5,000/month after. JD leads it for CoverMe. See [[2026-11-09 RehingedAI - Market Build and Revenue Engineer Proposal]] and [[2026-11-10 CoverMe - Rehinged working session 1]].

Our own prospect-list work continues alongside Rehinged (1–2 hrs/week); we bring it to Rehinged when it's useful.

## Open questions
- Which states/segments to push first?
- Replace Apollo for this client? See `docs/bd-stack-analysis-2026-09.md`.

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
- Repo: `blueflux_prospector/clients/coverme/` (thesis: `grounding/COVERME.md`)
- Campaign drafts and sequences: `Desktop/coverme_campaigns/`

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
- 2026-11-09 — stage TBD → active; next action: finalize list(s) and begin a campaign, no due date, standing 1–2 hrs/week; contacts Gregg, Taylor Phillips, Avi Krishna Kumar; likely a commercial line, to revisit with GovBox (John David).
- 2026-11-09 — AutoGov removed from the vault: it's historical, the company that used to be what CoverMe is now (John David).
- 2026-11-09 — filed RehingedAI's Market Draft (2026-10-02) under Research, status received ([[2026-10-02 RehingedAI - Market Draft]]).
- 2026-11-10 — working session 1 with Rehinged ([[2026-11-10 CoverMe - Rehinged working session 1]]); proposal filed under Contracts, status proposed. Next action → Gregg's approval and payment, due 2026-11-23 (proposal expiry). The previous next action, finalizing our own prospect lists, is on hold pending the open question above (INFERRED; confirm).
- 2026-11-10 — correction: our prospect-list work is not on hold. It continues alongside Rehinged, and we bring it to Rehinged when necessary (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): CoverMe came out of CaseVue (Gregg to tell the full story in his brain dumps). Health Catalyst could bring CoverMe work.
- 2026-11-14 — Harvested from the CoverMe Claude Code session (2026-09-14 to 2026-11-04): hospital email campaign built in `coverme_campaigns` ([[CoverMe - Hospital email campaign]]). Nationwide seeds rebuilt from CMS; 798 wedge hospitals ($15.2B bad debt), southeast first. Nursing homes are a separate, later track sold per building through chains. Four blockers wait on us (address, free-analysis offer, outcome figures, one bad row). The 51 rebuilt seed files in `blueflux_prospector` aren't committed yet.
- 2026-11-20 — PL&C members meeting ([[2026-11-20 Phillips Land and Capital - Members meeting]]): whether CoverMe comes into Phillips Land and Capital is "complicated" and will be handled case by case during the first year. Relationship unchanged.
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): Gregg postponed approving the Rehinged proposal and paying month 1 until about 2027-01-01, with no new expense "until there's some sort of road". Next action and due date updated. The Ohio letters are dropped.
