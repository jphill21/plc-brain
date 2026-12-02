---
type: topic
created_by: claude
tags: [internal]
---
# Writing style

The house rules for anything written for someone outside this vault, for every company: letters, proposals, emails, one-pagers, decks, LinkedIn posts, website copy, and doc notes that get sent. Read this before writing or editing a sentence a reader outside the team will see.

It started as CaseVue's letter rules (`casevue_proposals/.claude/skills/proposal-letter/references/writing-style.md`) and still applies there unchanged. This note is the general version.

## Where it came from

Gregg, reviewing a CaseVue draft on 2026-09-28:

> "My problem is that it is now full of AI slop, Claude's opinions, and a weirdly condescending tone. Secretary Mann is an expert. We have worked together (she worked for me) many years ago."

And the next day, on a revision that had already been corrected for it:

> "Again with the telling them how to do their job."

It happened twice in a row after a direct correction. That's why these rules are mechanical rather than left to judgment.

## Why it happens

1. **Notes to the writer end up in the document.** `[[TODO]]` markers and bracketed questions show up in every draft the author reads, so a draft full of them reads like a lecture. *Fix: ask in conversation or under **Needs you**, never in the file.*
2. **Explaining the reader's own world to them** to show competence. It shows the opposite. *Fix: cut the sentence. No shorter version of it works.*
3. **Padding a short, confident piece into a long, hedged one.** The best letters in this vault are short and contain no statistics. Added length is almost always one of the five cuts below.

## The five cuts

Cut any sentence that does one of these. Don't shorten it, cut it.

1. **Explains how the reader's business, program or process works.** If it tells them about their own operation, they already know it.
2. **Describes what they will do after they say yes.** State the offer. Their process is theirs to run.
   ✗ "From there, the Department would select the population, assemble the sample, and convene the relevant staff."
   ✓ "You pick the population."
3. **Describes their motives or priorities back to them.** No "the interest you have shown in…", "your commitment to…", "given your focus on…". If there's a real occasion, name it: "Thank you for the time you gave me last month."
4. **Quotes statistics about their own organization** unless they asked. They know their numbers. Keep figures in research notes and reviewer notes, where they inform our side.
5. **Recommends what they should do.** Say what *we* will do.
   ✗ "The Department should consider starting with the ABD population."
   ✓ "A sample of roughly 1,200 redeterminations from any one of: acute care; ABD; community care."

**The test, sentence by sentence:** does this tell the reader something they already know, or tell them how to run their own shop? If either, cut it. Don't soften or reframe it. The urge to rescue the sentence is what produces the hedged version.

## What good looks like

Gregg's own prose, from the Louisiana letter:

> "More than thirty years ago, I developed a process that brings together intake, verification of applicant information, third-party data acquisition, algorithmic risk scoring, and weighted decision support. We have applied that approach in dozens of states and across hundreds of providers and private insurance organizations, including work in Medicaid, long-term care, and food assistance."

It states the offer and the credential, names what would be delivered, and stops. No adjectives are doing persuasive work. One sentence covers the method, one the track record.

## When John David, Gregg or a client wrote the text

It's theirs. Fix:
- wrong facts, dates, names, titles, addresses
- anything legally or procurement-risky
- bullets, signature blocks, mechanical formatting

Don't fix word choice, sentence rhythm, paragraph order, or anything you'd call "tightening" or "making it flow." If a sentence seems weak, say so in conversation and let them decide. Rewriting it and presenting the result is how "Claude's opinions" got earned. This matches the vault's authorship rules in `CLAUDE.md`.

## Habits that read as AI

Run the `humanizer` skill for a deeper pass on anything long. These are the ones that keep showing up here:

- **Rule of three.** "accurate, efficient, and defensible." Pick one.
- **Em-dash asides**, two or three to a paragraph. Use a comma, a period, or parentheses.
- **Negative parallelism.** "This isn't about X, it's about Y."
- **Tacked-on -ing clauses.** "…, strengthening integrity while reducing burden."
- **Inflated words.** critical, robust, comprehensive, seamless, unprecedented, leverage, transformative, pivotal, delve.
- **Hedge stacks.** "may potentially help to support."
- **Restating the ask in the close** after it was already stated once.

One mention of the offer, one of the price, one action step. The Arkansas and Louisiana letters each name the fee exactly twice, once in the opening and once in the pricing paragraph, and that's deliberate.

## Per-company voice

These rules are the floor. A company's own voice sits on top and lives in its folder. Examples: Phillips Land and Capital's Brand Brain under `10 Companies/Phillips Land and Capital/Docs/`, and CaseVue's letter skill. Where a company's voice rules are stricter, they win.
