---
title: Fast-forward fill button
area: Buttons and hover
tags: [button, hover, arrow, fill, cta, saas]
added: 2026-12-09
---

# Fast-forward fill button

A dark "Book a demo" button with a lime square holding a small dotted arrow; on hover the lime square stretches across the whole button and fills it with a row of marching arrows, like pressing fast forward.

![frames](../media/button-fast-forward-fill-1.jpg)

**What it is.** The arrow lives in a bright square at the left end of a dark pill. Hover grows the square to the button's full width, covering the label, and the single arrow becomes a repeating strip of dotted chevrons that scroll right. Moving off shrinks it back to the square with one arrow.

**Why it works.** It takes the button's one-word job ("go") and exaggerates it into a joke you get instantly. The loud accent is confined to a small square until you ask for it, so the page stays calm. See [Two quiet colors, one loud accent](complementary-accent.md).

**Where it fits.** SaaS and B2B "Book a demo" and "Get started" buttons, especially automation or speed products where "faster" is the pitch.

**Building it.** An absolutely positioned accent layer with `clip-path: inset(0 calc(100% - 3rem) 0 0)` that transitions to `inset(0)` on hover. Inside it, a wide strip of arrow SVGs with a looping `translateX` keyframe (`animation-play-state: paused` until hover). The dotted look is just arrows drawn from small squares.

## Seen

- [Antimetal](https://antimetal.com/), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:09): https://www.instagram.com/p/Dgi0rGOIn31/
