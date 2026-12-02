---
type: research
company: "[[CoverMe]]"
provider: "[[RehingedAI]]"
deliverable: icp
date: 2026-10-02
status: received
files: ["[[2026-10-02 RehingedAI - Market Draft.html]]"]
applied_to: []
created_by: claude
tags: [research]
---
# 2026-10-02 RehingedAI - Market Draft

## The ask
A free "Market Draft" from Rehinged: a first read of CoverMe's market, prepared for Gregg Phillips (Co-Founder), built from cover.me, public CMS cost reports and public research. Not an engagement; it's the front end of their $4,000 Full Build ($500 per refresh).

## What came back
- **Thesis:** CMS data already shows which nursing homes carry the pattern the 2027 retroactive-coverage cut will hit (from 1 Jan 2027, Medicaid covers up to 2 months before the application month for traditional enrollees, down from 3; 1 month for expansion adults, per KFF).
- **Scope:** 18,181 accounts scored, 0–15 points each, tiered as Priority (12–15), Strong (9–11), Threshold (7–8) or Below (<7).

| ICP | Who | Scored | Priority | Strong | Confidence |
|---|---|---|---|---|---|
| 1 | Medicaid-heavy SNFs, independent or groups under 10 buildings | 5,660 | 26 | 492 | Low |
| 2 | SNF buildings inside operators of 10+ | 8,053 (283 operators) | 217 (held by **40 operators**) | 1,775 | Medium |
| 3 | Short-term and critical access hospitals with heavy uncompensated care | 4,468 | 47 (all in expansion states) | 317 | Medium |

- **Buyers by ICP:**
  - ICP 1: Administrator, with the Business Office Manager as champion.
  - ICP 2: VP Revenue Cycle or CFO at the operator, with a regional business office director as champion.
  - ICP 3: VP Revenue Cycle or CFO, with the Director of Patient Access as champion.
- **Recommended order:**
  1. ICP 2 first: 40 operator conversations reach all 217 Priority buildings, and it matches CoverMe's 175-building case study (47% less bad debt from Medicaid denials).
  2. Lead with the retroactive cut.
  3. ICP 1 next, worked by territory (26 Priority buildings in 9 states).
  4. ICP 3 before January, in expansion states.
- **Questions only CoverMe can answer:**
  - Which segment (hospitals, nursing homes or states) brings in the revenue today?
  - Why does CoverMe lose deals: to another vendor, or to "we'll keep doing it by hand"?
- **Data gaps they disclose:**
  - Cost reports are FY2023–24, before the 2027 law, so they show the pattern of need, not the outcome.
  - Many accounts are missing a measure, which scores 0 and understates need: 3,558 in ICP 1, 3,232 in ICP 2 and 333 hospitals.
  - 2,918 ICP 1 buildings have no operator on record and are counted as independent.
  - State waivers on retroactive coverage aren't checked.
- **Data sources:** Rehinged's Snowflake copies of CMS SNF cost reports and ownership/chain records; data.cms.gov hospital cost reports; KFF; CBO.
- **What's shown vs. withheld:** 15 example accounts are named. The full scored list and contacts are held back for the Full Build.

## Claude's notes (for John David's review)
- **The list to finalize is mostly already defined.** ICP 2's 40 operators are the obvious first list: operator-level, VP Revenue Cycle or CFO. Our engine treats nursing homes as one vertical (`NURSING_HOME` in `clients/coverme/profile.yaml`) and seeds from CMS. Splitting by operator size (10+ vs. under 10) would line our lists up with ICP 1 vs. ICP 2. (INFERRED)
- **We could rebuild the facts ourselves.** The dimensions come from public CMS cost reports: Medicaid share of days, Medicare admissions, Medicare bad debt, uncollectible allowance, AR days and margin. The engine could attach them as signal fields. It would not collapse them into a 0–15 score: the repo's signals-not-scores rule (CLAUDE.md §2) keeps scoring downstream. (INFERRED)
- **Next question for Gregg, Taylor and Avi:** the two questions above (revenue split, why deals are lost). Their answers would change whether ICP 3 moves ahead of ICP 2.
- **Brand separation:** the draft notes that state Medicaid/SNAP agencies are CaseVue's buyers and need their own build. Keep that out of CoverMe outreach.
- **Timing:** this is dated 2026-10-02, and the "ICP 3 before January" window is now under two months.

## Our review
<!-- John David: what holds up, what's wrong, what we'll use. -->

## How it was applied
-
