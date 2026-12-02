---
type: topic
created_by: claude
date: 2026-12-02
tags: [internal, system]
---
# System architecture

How the brain, the agents and the people fit together, across every venture. Decided with John David on 2026-12-02. Supersedes the "Vault and agent code" line in [[Operating rhythm and stack]] where they differ.

## One engine, a brain per venture

- **Engine** (shared, holds no business data): skills, templates, folder structure, dashboards, frontmatter rules, writing style, the agent template, and lessons about *how to do the work*. Packaged as a Claude Code plugin; also installable in Cowork for non-technical users.
- **Brains** (one per venture, private): companies, people, meetings, contracts, money, the venture's own settings (people, voice, stages, approval rules) and company-specific lessons.
- Planned brains: **PL&C** (John David, Gregg, Taylor), **Flourish** (John David, Emma, Callie), **NexFusion**. Flourish and NexFusion currently sit in this vault and move out at the split. **F3 and GovBox stay in the PL&C brain** for now (John David, 2026-12-02); F3 can split out later if it brings in its own people or needs its records kept apart. Keep F3's own contracts, SOWs and Faith Lifeline work in its folder so a later split is a clean move.
- **Builds flow both ways.** Anything built in one brain gets *promoted* to the engine once venture data is stripped out; every brain *updates* from the engine. A `promote` skill does the check, John David approves. Each weekly review lists what's new in the engine.
- **Isolation rules:** an agent works in one brain per run; shared tool agents (e.g. ArcGIS) keep no memory between ventures; only John David sees across ventures (a private cross-venture brief may read all brains and writes to none).

## Where it lives

- GitHub account **jphill21** (John David's personal account) owns everything for now: `brain-engine`, `plc-brain`, `flourish-brain`, `nexfusion-brain`, plus agent repos (`prospector` already there). All private. Can move to an org later without breaking anything.
- Git repos should not sit inside OneDrive. At the split each brain gets cloned outside OneDrive and Obsidian is reopened there.
- Claude: Team plan deferred (John David, 2026-12-02). Until then, routines run on the individual plan's lower daily cap.

## Desks

Every function has the same shape: owner, agents, what it reads, what it produces, and a human gate before anything leaves.

| Desk | Agents | Gate |
|---|---|---|
| Chief of staff | intake, daily brief, weekly review, deadline watch, scheduler, bottleneck check | unclear stage changes |
| Biz dev | prospector, pre-brief, follow-up drafter, proposal drafter, matchmaker | anything sent to a client or buyer |
| Gov capture (GovBox) | opportunity radar, agency profiles, teaming maps, compliance matrix, red team | go/no-go, pricing, proposal sign-off |
| Marketing | content drafter, campaign builder, website builder, asset maker | every published piece; brand separation |
| Workshop | builder (from the agent template), code reviewer, ArcGIS agent | merges, deploys, client-facing tools |
| Admin | contract watch, cost tracker | signing, paying |

Each venture turns on only the desks it needs. PL&C is GovBox's first client: the gov capture desk run internally becomes the product.

## How much agents may do alone

| Level | May | Now |
|---|---|---|
| 0 | draft for a human | proposals, outreach, content, code |
| 1 | act internally (file, update tracking fields, post briefs) | intake, briefs, deadline watch |
| 2 | act externally after approval | follow-ups, scheduling replies |
| 3 | act externally alone | nothing |

An agent moves up only after a ~10-run scored test. Government and healthcare work stays at level 2 or below.

## Who uses what

| User | Interface |
|---|---|
| Builder (John David) | Claude app Code tab for running; VS Code for building |
| Operators (Emma, Callie, Gregg, Taylor) | Claude app: a Project per venture, Cowork with the venture's plugin, Slack, phone app |
| Viewers (partners, clients) | web pages built on the brain (dashboards, forms) |

Operators never edit the brain directly. Their input comes through a door (chat, Slack, inbox) and the intake agent files it.

## Outside tools

Evaluated 2026-12-02: none replace the hub. Hermes Agent is worth watching as a texting front door for Gregg (contained, no memory of its own). OpenClaw (security record), Grok Bot (data on xAI, no audit trail), Manus (closed) and Zapier/Make/Lindy are out for now. Test for any new tool: does it read and write the brain, can we export, does it add a layer?

## Build order

1. Foundation: repos, engine/brain split, intake and briefs.
2. Biz dev: pre-briefs and follow-ups; prospector onto the agent template.
3. Gov capture: radar pilot in one lane.
4. Marketing: a voice file per brand, then content agents.
5. Workshop: agent template standard; ArcGIS when a client needs it.
6. Admin: contract watch and cost tracking, any time.

## Open
- Desk owners; Taylor's and Callie's roles.
- How Emma and Callie communicate day to day (decides Flourish's main door).
- Which desk comes after the foundation: biz dev or the GovBox radar.

## Log
- 2026-12-02 — created from the architecture discussion with John David.
- 2026-12-02 — F3 stays in the PL&C brain for now; split later if needed (John David).
