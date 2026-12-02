---
type: company
relationship: internal
stage: TBD
industry: Business development and service contracts (Phase 1); land and real estate in a separate sister LLC (Phase 2)
website:
owner: "[[John David Phillips]]"
next_action: Draft the simplified three-member operating agreement and open the bank account; spouse and death terms go to the January members meeting
next_action_due:
last_touch: 2026-11-20
repo_client:
related: ["[[UnitedAI]]", "[[Software Contract Solutions]]"]
initiatives: []
capabilities: []
aliases: ["PL&C", "Phillips Land and Capital, LLC"]
created_by: claude
tags: [company]
---
# Phillips Land and Capital

## Snapshot
**Phillips Land and Capital, LLC** is the umbrella company that everything we do sits under (John David, 2026-11-20). It's an Alabama multi-member LLC, formed on 2026-11-06 when the Secretary of State approved the Certificate of Formation. The EIN was issued the same day. It's taxed as a partnership, the IRS default, and has no employees.

- **Members (Class A, voting):** [[Gregg Phillips]], [[Taylor Phillips]], [[John David Phillips]], with equal ownership. Helen, Katie and Emma become non-voting members. This was decided at the [[2026-11-20 Phillips Land and Capital - Members meeting|2026-11-20 members meeting]] and is final once the operating agreement is signed.
- **Address:** office in Hoover, AL. The SCS agreement gives it as 508 Mineral Trace, Suite 101, Hoover, AL 35244.
- **Phase 1 (now):** business development and service contracts, run under brand names (trade names / DBAs) such as **GovBox**.
- **Phase 2 (later):** land and real estate, held in a separate sister LLC rather than in PL&C.

How the umbrella fits together is in [[Business structure]]. The full formation record is in [[2026-11-20 Phillips Land and Capital - Formation Summary]].

## What we do for them / with them
This is our own operating company. Client contracts, DBAs and equity stakes are held by PL&C: the SCS agreement as PL&C DBA GovBox, and the planned one-third of [[UnitedAI]].

## Status
Formed, and the EIN is issued. The operating agreement isn't drafted yet and the bank account isn't open. Next comes the family members meeting to settle membership, ownership, money, management and buyout terms. Those answers become the draft operating agreement.

## Open questions
Left open after the [[2026-11-20 Phillips Land and Capital - Members meeting|members meeting]]; the full list with context is in that note.
- Do Helen, Katie and Emma hold non-voting units, or only sign spousal consents? The sheet and the transcript disagree. If units, what share?
- Death buyout: buyback at a formula funded by insurance, or units passing to the spouse as non-voting
- Deal revenue split: 90/10 is preliminary, to revisit after the first few deals
- Coin collection contribution: confirm the ~$68,000 estimate and each member's share
- Contingency if all three Class A members die (Claude drafting options)
- A working definition of "anything out of the ordinary" (unanimous vote)
- Which other companies come in: RehingedAI (likely), CoverMe, CaseVue, Klok, Flourish, NexFusion

## Formation checklist
The formation tasks, now with owners, are in the [[2026-11-20 Phillips Land and Capital - Members meeting|members meeting]] action items and appear under Open action items below.

Later, not tasks yet: revisit an S-corp election with the CPA after a year of service revenue; form a separate land LLC when Phase 2 begins.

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
- Formation summary (original text): [[Phillips Land and Capital, LLC - Formation Summary]] in `98 Attachments/`
- Family Members Meeting agenda PDF: not in the vault yet. Save it to `Docs/`.
- Certificate of Formation and CP 575 EIN letter: not in the vault yet.

## Log
- 2026-11-20 — note created as the umbrella company everything sits under (John David). Formed in Alabama 2026-11-06; EIN issued 2026-11-06; taxed as a partnership; members Gregg, Taylor and John David. Next action: family members meeting for the operating agreement. Stage left `TBD` for John David ([[2026-11-20 Phillips Land and Capital - Formation Summary]]).
- 2026-11-20 — Members meeting (Gregg, Taylor, John David) ([[2026-11-20 Phillips Land and Capital - Members meeting]]). Decided: equal thirds, member-managed, any one member can sign, Helen, Katie and Emma as non-voting members, a family coin collection as the initial contribution, and year-end distributions. UnitedAI goes in; RehingedAI likely. The separate family meeting is no longer the next step, so next action → draft the operating agreement. Formation checklist moved to the meeting's action items.
- 2026-11-20 — Quill transcript added to the meeting note. It gives: coin collection ~$68,000; RehingedAI equity (~$50,000) and UnitedAI (~$10,000) to transfer in; a preliminary 90/10 deal revenue split; Chris as the preferred attorney; Gregg re-signs client contracts under PL&C; Taylor builds the GovBox brand and website. Open: spouses as members vs. consent only, and the death buyout terms.
- 2026-11-23 — Brand Brain draft v1.1 filed in Docs/ (Claude, for John David): positioning, voice and tone, visual direction. Land is kept out of PL&C's brand, GovBox signs as a d/b/a, and the positioning rests on the family-owned structure. Not adopted; decisions listed in the doc ([[2026-11-23 Phillips Land and Capital - Brand Brain (draft v1.1)]]).
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): keep it simple. A three-member operating agreement now, even thirds (coin collection split the same), so the bank account can open. Spouse units (leaning non-voting) and the death buyout go to a January members meeting; spouses may sign a one-page agreement meanwhile. Next action updated (Gregg and John David).
- 2026-11-30 — First-draft GovBox one-page website built from the Brand Brain pitch: `GovBox website/index.html`, private preview at https://claude.ai/artifact/DQvep7wd6iiEpD51DG3kEL. No client names or numbers; email, domain, hosting and Taylor's brand still open (John David).
- 2026-11-30 — Partnership call with [[Rob Crousure]] ([[2026-11-30 Phillips Land and Capital - Partnership with Rob Crousure]]): GovBox and Rob's side agreed in principle on an MSA with deal-specific amendments (3–4 standard deal versions). Gregg wants money up front per deal to cover a 3–6 month cash gap (tokens, John David's payroll, data); the amount isn't settled.
- 2026-12-02 — GovBox website rebuilt around the GovBox concept ([[GovBox concept]]): seven-stage capture chain, agents vs. people, Silver/Gold/Platinum, design-partner call to action. Same preview link (John David).
- 2026-12-02 — Six GovBox logo concepts drafted on a design canvas: https://claude.ai/artifact/2dJTb6DFw785gNJpDciczm. Not chosen; Taylor owns the GovBox brand (John David).
- 2026-12-02 — GovBox colour direction from John David: federal navy and gold, or liberty red, navy and white. Eight logo takes in both palettes added to the logo canvas.
- 2026-12-02 — John David shortlisted logo B (G-Box) and H (Boxed Wordmark); refinements and mockups added to the logo canvas.
