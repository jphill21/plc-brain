---
type: doc
company: "[[CoverMe]]"
kind: campaign plan
date: 2026-11-04
file:
source: Desktop/coverme_campaigns/ (sequences/targeting-strategy.md, sequences/campaign-brief.md)
created_by: claude
tags: [doc]
---
# CoverMe - Hospital email campaign

## What it is
Our own outbound campaign for CoverMe to hospitals, built in the `coverme_campaigns` repo (pushed to GitHub). Runs alongside the Rehinged engagement. The source documents live in that repo; this note is the summary.

## Key points
- **Two separate sales tracks** (John David): hospitals now; nursing homes later, sold per building through chains, because it's a different sale. Small nursing-home chains often have a CEO acting as COO.
- **Targeting signal:** a high ratio of bad debt to charity care (and a heavy Medicaid population), not raw uncompensated care.
- **Core band:** 100–399 beds. Under 50 beds and financially distressed hospitals are parked.
- **National numbers (CMS cost reports, all 50 states + DC):** 798 "wedge" hospitals (core-sized, bad debt at least 2× charity care) carrying $15.2B in bad debt; 574 have a website.
- **By region:** southeast 219 (167 with a website), midwest 191 (98), northeast 165 (127), pacific 124 (99), south-central 55 (42), mountain 44 (41). **Southeast goes first.** Largest single target: University Hospital, NJ ($175M bad debt).
- **Contacts:** the original 100 emails were all generic inboxes, so the campaign was rebuilt around 173 named finance contacts.
- **Sequence:** three emails, sent from cover.me as Gregg. Step 3 offers a free self-pay analysis.
- **Blockers, all ours to decide:**
  - Confirm the postal address: CoverMe Services Inc., 508 Mineral Trace, Suite 101, Hoover, AL 35244.
  - Approve honoring the free self-pay analysis.
  - Approve using cover.me's outcome figures in outbound email.
  - Fix the Lakeland Community Hospital row (name and title mismatch).
- **ProPublica:** free, no key. It confirms nonprofit filings; charity-care detail (Schedule H) is only in the IRS XML.

## Original
`Desktop/coverme_campaigns/sequences/` (targeting-strategy.md, campaign-brief.md, step-1 to step-3) and `targets/hospitals-<region>-core-wedge.csv`
