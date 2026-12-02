---
type: company
relationship: prospect
stage: discovery
industry: Healthcare / virtual cardiology
website: https://allheart.health
owner: "[[John David Phillips]]"
next_action: Gregg goes back to AllHeart with a state-by-state plan (pilot state first, pass on phase 1)
next_action_due: 
last_touch: 2026-11-30
repo_client:
related: []
initiatives: []
capabilities: [virtual-cardiology, remote-patient-monitoring]
created_by: claude
tags: [company]
---
# AllHeart

## Snapshot
"An AI-native cardiology care company." Patients connect a BP cuff or watch; readings reviewed 7 days a week, same-day messages, a cardiologist visit within 24 hours. Covers blood pressure, AFib, heart failure and post-stent follow-up in all 50 states. Practices, virtual clinics, health systems and device companies refer patients; the signed note goes back to the referrer's chart.

- $149 without insurance; accepts Original Medicare, Anthem Blue Cross, Blue Shield of California, UnitedHealthcare, Aetna, Health Net
- Clinical services by "an independent medical practice"; leadership and HQ not stated

## What we do for them / with them
Potential client: generate lead pathways for them. Introduced by [[Rob Crousure]], a friend of Gregg's who also works with AllHeart. Founder: [[Aditya Kashyap]].

Their vision (from the 2026-11-05 call): AllHeart as the front line for both speed to appointment and early detection of heart events through mainstream wearables (Oura, Whoop). The goal is to become the "Palantir" of heart care and then primary care. They want to sell to the VA.

## Status
Prospect, discovery. Intro call 2026-11-05 with Aditya, Rob, Gregg and John David. The catch-up call needs rebooking for this week or next.

## Open questions
- Deal structure: likely a deal with Rob Crousure to make this happen. Not decided.
- What are our next steps? This needs an internal meeting with Gregg.
- The VA goal is federal work: does AllHeart belong under GovBox later? (INFERRED)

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
- Website: https://allheart.health (only the homepage rendered; subpages weren't readable)
- Contact: care@allheart.health · (888) 760-2388 · partner referrals: allheart.health/partner-referral

## Log
- 2026-11-09 — note created from website.
- 2026-11-09 — relationship → prospect (potential client), stage → discovery after the 2026-11-05 intro call ([[2026-11-05 AllHeart - Intro call]]). Next action: rebook the catch-up call, due 2026-11-20 ("this week or next"). Name confirmed: AllHeart (John David).
- 2026-11-11 — Kickoff call ([[2026-11-11 Internal - Kickoff with Gregg]]): no deal yet. Possible California/San Diego trip next week to meet Jim, Rob and AllHeart; Gregg hesitant because of Health Catalyst timing.
- 2026-11-25 — Pipeline review ([[2026-11-25 Internal - BD pipeline review]]): Gregg had a good call with AllHeart on 2026-11-24. [[Rob Crousure]]'s firm represents AllHeart. Because they're doctors, it's hard for them to pay us for BD, and an hourly deal has significant problems. Rob and AllHeart are drafting a business agreement for us (started 2026-11-25). Next action updated; no due date given.
- 2026-11-30 — Partnership call with Rob ([[2026-11-30 Phillips Land and Capital - Partnership with Rob Crousure]]): AllHeart was priced before the new GovBox–Rob structure and will take longer. Gregg will propose multi-state program navigation: a pass on phase 1, one pilot state, then each additional state, targeting MS, LA, GA, AL and TN through his commissioner relationships. Gregg is most confident about this deal. Next action updated. last_touch → 2026-11-30 (via Rob).
