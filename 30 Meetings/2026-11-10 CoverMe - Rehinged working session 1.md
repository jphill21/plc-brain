---
type: meeting
date: 2026-11-10
kind: client
companies: ["[[CoverMe]]", "[[RehingedAI]]"]
attendees: ["[[Gregg Phillips]]", "[[Jim Sagar]]", "[[John David Phillips]]"]
source: Recorded call; transcript and Rehinged's written summary
raw: "30 Meetings/_raw/2026-11-10 CoverMe - Rehinged working session 1 (transcript).txt"
created_by: claude
tags: [meeting]
---
# 2026-11-10 CoverMe - Rehinged working session 1

Originals: transcript and Rehinged's summary PDF in `30 Meetings/_raw/`. Proposal: [[2026-11-09 RehingedAI - Market Build and Revenue Engineer Proposal]].

John David joined partway and stayed muted; Jim offered to take his questions, which weren't asked on the call.

## Summary
- **CoverMe's history (Gregg):** risk scoring since 1996 (Deloitte, then Texas HHSC), AutoGov in January 2006, renamed to CoverMe Services. Medicaid 2006–2010, post-acute from 2010, acute-care hospitals from 2015. About 43 million cases scored.
- **How it worked:** a 4–5 minute interview, outside data (e.g. LexisNexis, insurance verification) and an algorithmic gate. Scores 0–100 in real time: 0–40 red, 41–70 yellow, 71–100 green. The score was dynamic and moved as information was added. The average first score was about 57–58, so most cases needed more information.
- **Pricing then:** about $750/month for one post-acute building, up to $25–50K/month for a 750–1,000-bed teaching hospital.
- **What killed it:** COVID sent interviewers home (phone interviews, HIPAA concerns); EHRs (Epic, Cerner) control acute care, integration took years, and one EHR built its own version while talking to CoverMe about integrating, at one of CoverMe's biggest customers. Agentic tools then overtook the SaaS model.
- **What remains:** scoring models (built in SAS Enterprise Miner, converted to C/C++ for speed), a well-organized codebase, Confluence documentation, bug and testing history, all 43M cases. RetroCheck (the back-end version) ran about 17,000 cases a week before COVID. Hosted in AWS GovCloud. Gregg would give representative chunks of data, not all of it, to avoid overtraining.
- **Where Gregg wants to go:** CoverMe 3.0, rebuilt around agents, cheap enough for rural hospitals and states, and agents for BD, sales and marketing too. Federal focus on fraud control makes the timing good. His takeaway: use this now to start rebuilding the codebase, not only sales and marketing.
- **Team:** Gregg, JD, Taylor. Avi has been part-time for about 45 days, mostly on F3/FEMA work; pricing agreed, back full-time by about end of month.

## What Jim showed and said about Ranger
- **One agent, not silos.** Jim chose one main agent, Ranger, that knows the product, the users and the market, instead of separate agents, as the best path to product-market fit.
- **Agents with job descriptions, memory, tools and data access**, sitting between the data layer and the user; output can go to a human, another system, or another agent.
- **Market map prototype:** an interactive U.S. healthcare market map clustered by entity type with state and county drill-down, built by Ranger in about two hours from spoken instructions. Prototype only, running locally.
- **Market Pulse:** an agent that runs Monday, Wednesday and Friday, reads the news relevant to vendors selling to SNFs, summarizes it, and enriches it with Rehinged's own facility data from Snowflake. Jim approves before it publishes. Ranger built it.
- **Human in the loop:** Jim cut his review steps from five to two (approve the run; approve the final check from a separate "hostile reviewer"), then he sends the email himself.
- **Handoff to engineers:** Ranger writes Markdown handoff files; the engineers' Codex agent turns them into Jira tickets. Idea to tickets in about a day.
- **Where it's heading:** MCP servers next year. Customers' own Claude would pull Rehinged intelligence instead of logging in.
- **Jim's recommendation for CoverMe:** build CoverMe its own **product manager agent** whose job is converting CoverMe 2.0 to 3.0, loaded with Gregg's 20 years of knowledge and Ranger's market intelligence, working with Avi, the engineers and JD.

## Decisions
- Gregg likes the proposal and finds the pricing "more than fair." He'll run it by Catherine, then send approval.
- **JD leads the engagement for CoverMe.**
- Gregg may need "an extra couple weeks to find the money," but intends to go ahead.

## Action items
- [x] Send the proposal to Gregg [owner:: [[Jim Sagar]]]
- [ ] Review the proposal with Catherine and send approval [owner:: [[Gregg Phillips]]] [due:: 2026-11-23]
- [ ] Lead the CoverMe engagement with Rehinged [owner:: [[John David Phillips]]]
- [ ] First working session to agree month 1's plan (Gregg, JD, Taylor, Jim, Stephen) [owner:: [[John David Phillips]]]
- [ ] Gather product documentation, demos and the data-source list for week 1 [owner:: [[Gregg Phillips]]]
- [ ] Send Jim John David's questions (MCP, data ownership, how Ranger is structured) [owner:: [[John David Phillips]]]

## Signals & opportunities
- **F3 came up (Gregg):** F3.now app, a RAG/LLM for FEMA and funding questions, Esri/ArcGIS ecosystem, a convening module from small-town mayors to state emergency managers. Gregg sees a Market Pulse-style brief for emergency management (~$500B ecosystem) as a way to recruit and educate. (Logged on [[F3 (Faith Friends and Family)]].)
- **Klok came up:** klok.global; white papers under Resources that Gregg says don't come close to Market Pulse's depth. Multiple people work on it. (Logged on [[Klok]].)
- **Medicaid Matters:** state microsites CoverMe built as a marketing tool.
- **Rob (Crozier in the transcript)** works with Jim: Jim shares prototypes with him for sales guidance, and he was part of Rehinged's old ICP process. Likely the same Rob who introduced AllHeart (INFERRED).
- **Gregg and Rehinged have history:** Jim describes Gregg as a past investor, partner and customer.
- Gregg mentioned "something else... a new contract" for someone else he's juggling (INFERRED: ARPI or SCS).

## Open questions
- The proposal excludes writing or changing code and building the next version; Gregg's takeaway was to start rebuilding the codebase. Is everyone clear that month 1 is diagnosis and specs only?
- Who builds the product manager agent Jim recommended, and is that quoted separately?
- Does JD's time leading this sit under PL&C, and is it paid?
