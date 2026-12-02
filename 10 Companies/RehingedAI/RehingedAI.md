---
type: company
relationship: partner
partner_role: BD arm
stage: discovery
industry: AI commercial intelligence
website: https://rehinged.ai
owner: "[[John David Phillips]]"
next_action: Schedule a call with Jim Sagar on the MCP and next steps for how we'll use their product
next_action_due:
last_touch: 2026-11-10
repo_client: 
related: ["[[CoverMe]]"]
tags: [company]
---
# RehingedAI

## Snapshot
Commercial intelligence service: builds a company's market (scored buyers, signals, verified contacts, draft outreach), delivered by a small team working with agents they built. Publicly positioned on U.S. healthcare; per John David, the agent works across any industry.

## What we do for them / with them
Partner, not a client. Working toward a private deal to connect our BD work to their MCP and agents.

## Status
Partner, discovery. Contact: [[Jim Sagar]] (Founder and CEO). Next: a call with Jim on the MCP and how we'll use their product (to be scheduled). Delivered so far: Market Drafts for CoverMe and Health Catalyst.

**How they work (from the 2026-11-10 session):** one main agent, **Ranger**, that knows the product, users and market, rather than separate siloed agents. Specialist agents such as Market Pulse (Mon/Wed/Fri SNF news brief enriched with their Snowflake facility data). Humans approve the run and the final check from a separate reviewer; Jim sends deliverables himself. Ranger writes Markdown handoffs that engineers' Codex turns into Jira tickets. MCP servers planned for next year, so customers' own Claude can pull Rehinged intelligence. Team includes [[Stephen Kowalczyk]] (architecture); engineers in Argentina and Brazil.

## Open questions
- MCP details: endpoint, auth, tool list, rate limits. Jim says MCP is coming "next year."
- Deal terms: use for our own BD vs resale, data ownership, what can flow into clients' CRMs.
- How do they see the overlap with CoverMe/CaseVue's healthcare market?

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

## Research delivered for our clients
Everything this partner has produced, across every client.
```dataview
TABLE WITHOUT ID file.link AS Research, company AS Client, deliverable AS Deliverable, status AS Status
FROM "10 Companies"
WHERE type = "research" AND provider = this.file.link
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
- Public site: https://rehinged.ai (pricing, FAQ, intelligence pages)

## Log
- 2026-11-06 — note created from repo grounding docs.
- 2026-11-06 — moved into its own folder; added Contracts and Research.
- 2026-11-09 — first deliverable on file: free Market Draft for CoverMe, dated 2026-10-02 ([[2026-10-02 RehingedAI - Market Draft]]). Upsell offered: Full Build $4,000, refresh $500.
- 2026-11-09 — second deliverable: Market Draft on Health Catalyst, dated 2026-11-05, as prep for our intro meeting ([[2026-11-05 RehingedAI - Market Draft]]).
- 2026-11-09 — stage stays discovery; contact Jim Sagar (Founder and CEO); next action: schedule a call with Jim on the MCP and how we'll use their product (John David).
- 2026-11-10 — CoverMe working session 1 ([[2026-11-10 CoverMe - Rehinged working session 1]]); Rehinged proposed $8,000 month 1 / $5,000 per month to CoverMe ([[2026-11-09 RehingedAI - Market Build and Revenue Engineer Proposal]]). Our own MCP/partnership questions weren't covered; next action unchanged.
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): the CoverMe proposal is internal to CoverMe, separate from PL&C. Using Rehinged for all PL&C BD would cost too much at current pricing; a partnership with GovBox is possible. Gregg has favorable pricing on a few deals.
- 2026-11-20 — PL&C members meeting ([[2026-11-20 Phillips Land and Capital - Members meeting]]): Gregg has some ownership in RehingedAI, and it will likely go into Phillips Land and Capital ("still up in the air"). Relationship and stage unchanged.
- 2026-11-20 — Meeting transcript: Gregg owns "part of the hinge" and plans to transfer the asset into PL&C, valued at about $50,000 (INFERRED speaker and meaning of the figure).
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): John David said [[Rob Crousure]] is the owner of RehingedAI. Earlier notes have Rob working with Jim Sagar on sales; confirm. No field changes.
- 2026-11-25 — Correction (John David): [[Rob Crousure]] is RehingedAI's largest investor and chairman of the board, not its owner.
