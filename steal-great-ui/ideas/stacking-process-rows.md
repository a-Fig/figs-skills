---
title: Process rows that stack over each other
area: Lists and services
tags: [list, process, scroll, sticky]
added: 2026-12-09
---

# Process rows that stack over each other

"Our 6-stage process": each stage is a full-width white sheet that slides up over the previous one and sticks, leaving the old one's number peeking out above.

![frames](../media/stacking-process-rows-1.jpg)

**What it is.** Stage rows ("(01) Sketch design", "(02) Design development", "(03) Development application") with a big bracketed number, an uppercase title, a photo and a paragraph. Each row is sticky near the top; the next one scrolls up and covers it, so you build a deck of sheets with only the top strip of each earlier one visible.

**Why it works.** A process is a sequence, and the stack makes that literal: you physically pile the steps up. It also keeps the section short in feel even with six long rows, because each one replaces the last instead of scrolling past.

**Where it fits.** Architecture, consulting, agencies: any "how we work" with four to eight steps. Close cousin of the stacking card pattern, but flat and full-width, which suits a serious brand.

**Building it.** Pure CSS: each row `position: sticky; top: calc(var(--i) * 3.5rem)` with an opaque background, inside one tall container. Optionally scale the covered row down slightly with a `view()` timeline so the pile has depth.

## Seen

- [OH Architecture](https://www.oharchitecture.com.au/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:27): https://www.instagram.com/p/DgdsqAfKSs0/
