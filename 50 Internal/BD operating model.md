---
type: internal
tags: [process]
---
# BD operating model

How research and BD work flows between us, our BD partners and our clients.
This is the process the agent follows. Change it here when the process changes.

## Roles

| Who | Role |
|---|---|
| **Us** | Own every client relationship, decide what research to commission, review it, and apply it. |
| **[[RehingedAI]]** (BD arm) | We use their tool and agents to research a client's market: ICPs, scored targets, buying signals, contacts, battlecards, campaign drafts, GTM plans. They don't contact our clients' buyers for us. |
| **Prospector engine** (`blueflux_prospector`) | Our own sourcing tool: target orgs, decision-makers, signal facts, pushed to the client's CRM. |
| **Clients** | Receive the applied result: target lists, campaigns, proposals, strategy. |

## The research loop

1. **Request.** We decide a client needs research and ask Rehinged (or do it
   ourselves). Create a note from the **Research** template in
   `10 Companies/<Client>/Research/` with `status: requested`, the
   `provider`, and the `deliverable` type. Add a task with a due date if there
   is one.
2. **Receive.** The deliverable arrives. Drop the files in `00 Inbox/` and say
   "process the inbox", or file them yourself next to the research note. Set
   `status: received`.
3. **Review.** Before anything reaches a client, check the findings against
   what we already know: the client's grounding doc, past meetings, and the
   engine's data. Write the result in **Our review**. Set `status: reviewed`.
   Anything unverified stays marked `(INFERRED)`.
4. **Apply.** Put it to work: update the client's grounding doc or engine
   profile, build a target list, write a campaign, or feed a proposal. Record
   each use under **How it was applied** and in `applied_to`. Set
   `status: applied`. Log it on the client's note.

`discarded` is a valid status when research turns out not to be useful;
say why in **Our review**.

## Deliverable types
Use these words in `deliverable` so the dashboards group cleanly:
`market-build`, `market-refresh`, `icp`, `target-list`, `contacts`,
`battlecard`, `campaign`, `sales-enablement`, `playbook`, `gtm-plan`,
`market-entry`, `crm-enrichment`, `other`.

## Rules
- **Research belongs to the client it's for.** File it under that client's
  folder, even when Rehinged produced it. Rehinged's own note shows everything
  it has delivered across clients.
- **Brand separation holds here too.** CoverMe research and CaseVue research
  are separate notes, even if one Rehinged build covered both.
- **Client data stays scoped.** Don't reuse one client's research for another
  client without checking the contracts on both sides.
- **Terms of use come from the Rehinged agreement.** What we can share with
  clients, and in what form, is set in `10 Companies/RehingedAI/Contracts/`.
  Until that's signed, treat their output as internal-only. (INFERRED as the
  safe default; confirm when the deal is done.)
