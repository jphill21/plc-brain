---
type: topic
created_by: claude
date: 2026-11-14
tags: [internal]
---
# Where to work: Claude Code and the vault

## What's been happening
- **Every Claude Code tab was opened from the `blueflux_prospector` folder.** That's nine conversations as of 2026-11-14: CaseVue/FindRFP, CoverMe, ShingleX, F3, SCS, ARPI/DHS, American Shield (two) and the vault build-out. Claude Code files every conversation under the folder it was opened in.
- **Tabs don't talk to each other.** Each one is its own conversation. They only share files on disk and a small memory folder tied to `blueflux_prospector`.
- **Opened there, Claude loads the lead engine's rules, not the vault's.** It doesn't see the vault's operating manual, its skills (process-inbox, daily-brief, weekly-review, new-company) or the per-company rules. So the work done in other tabs never reached the vault. Only the vault build-out tab was told to write there.
- **Work products ended up spread out.** `casevue_proposals/` (letters), `coverme_campaigns/` (hospital campaign), `blueflux_prospector/clients/*/` (lists, the ShingleX plan) and temporary scratch folders.

## The setup going forward

| Layer | What it is | When to open Claude Code there |
|---|---|---|
| **The vault** (`Desktop/second-brain`) | The record and home base: companies, people, meetings, deals, sent documents | **By default.** Meetings, deal updates, letters, pitch documents, "where are we with X", morning brief, weekly review |
| **A company folder** (e.g. `second-brain/10 Companies/CaseVue`) | The same vault, focused on one company. Loads the vault rules plus that company's `CLAUDE.md` | Long focused work on one client |
| **The repos** (`blueflux_prospector`, `casevue_proposals`, `coverme_campaigns`) | Workshops: the lead engine, the letter builder, the campaign tooling | Only to change code or run a list or letter build. Each repo's `CLAUDE.md` now says to file the results in the vault before the session ends |
| **Claude Docs** (claude.ai) | Shareable drafts you edit and comment on, e.g. the [[SCS - State One-Pager]] | Drafting something for others. When it's final, a PDF copy goes into the company's `Docs/` |

## Habits
- **One tab per job, not one tab per client forever.** Long tabs get compressed and lose detail. Start a fresh one; the vault carries the context between them.
- **End a repo session with "file this in the vault."** Vault sessions log as they go.
- **Drop new things in `00 Inbox/`** (call notes, contracts, decks) and say "process the inbox."

## How to switch (VS Code)
1. File → Open Folder → `Desktop\second-brain` (or File → New Window, then open it, to keep both).
2. Start Claude Code in that window. It picks up the vault's `CLAUDE.md` and skills automatically.
3. Keep `blueflux_prospector` in its own window for code and list runs only.
4. **On the Mac:** the vault sits in OneDrive. Check that it syncs there, or put it in git (still pending).

Claude's memory is tied to the folder too, so the vault starts with a fresh one. That's fine, because the vault is the memory.

## What was moved over on 2026-11-14

| From the tab | Now in the vault |
|---|---|
| CaseVue / FindRFP (2026-09-15 to 11-14) | Arkansas letter (sent) and Louisiana letter, Ohio drafts, the status memo for Gregg, all in `CaseVue/Docs/` with notes; CaseVue log and next action; people notes [[Janet Mann]], [[Jeff Landry]], [[Bruce Greenstein]] |
| ShingleX (2026-10-19 to 11-14) | [[ShingleX - 510(k) Plan]] (PDF), [[ShingleX - SAM.gov registration record]], product facts and website in the log |
| CoverMe (2026-09-14 to 11-04) | [[CoverMe - Hospital email campaign]] and a log entry |
| F3 (2026-10-14 to 11-04) | Partner-list rebuild in the F3 log |
| SCS, ARPI/DHS | Already in the vault. Also: "Karen and Victoria" are probably Karen Evans and Victoria Barton at DHS (from the ARPI note) |
| American Shield (two tabs) | **Not moved.** Removed from the vault 2026-11-09 by John David. Files stay in `clients/american_shield/` and `Desktop/american-shield-design/` |
| Edge Board (pick'em) | Not moved; personal |

## Loose ends found while doing this
- **Nothing in `blueflux_prospector` has been committed since the Mac setup.** About 70 changed files: the CaseVue contacts and engine fixes, the 51 rebuilt CoverMe seed files, F3, ShingleX and SCS. The Mac can't see any of it, and it isn't backed up in git.
- **CaseVue:** the Arkansas price and scope decision; SHORT says 30 days where the sent letter says one week; the Ohio letters are unsent; the Hunter key for checking the director emails.
- **FindRFP** stopped delivering on 2026-09-28 and found nothing for CaseVue. The keyword rebuild is written but not applied in FindRFP.
- **ShingleX:** the SAM.gov Entity Administrator ticket is on hold.
- **CoverMe campaign:** four sign-offs needed (postal address, the free-analysis offer, outcome figures, one bad row).

## Log
- 2026-11-14 — note created after harvesting the nine `blueflux_prospector` tabs into the vault.
