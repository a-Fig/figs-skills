---
title: Row inverts to black and shows a hidden photo
area: Lists and services
tags: [list, hover, image]
added: 2026-12-09
---

# Row inverts to black and shows a hidden photo

A white list of hiring steps; hovering a row turns it solid black with white text, and a photo that wasn't there slides out at its left end.

![frames](../media/hover-row-inverts-to-image-1.jpg)

**What it is.** "How we bring people on board": rows for screening application, first interview, second interview, meet the founder, offer. Each row is a small uppercase title, a paragraph and a number. On hover the row's background fills black, the text flips to white, and a small photo (people in that step) appears in the empty left gutter. Moving down the list moves the black band with you.

**Why it works.** Plain rows at rest, high contrast on hover: the black band is a strong "you are here" marker, and the photo rewards hovering with something you didn't know was there. It turns a dry process into people.

**Where it fits.** Careers pages, process steps, FAQs, team or service lists on otherwise quiet, typographic sites. Touch devices need a tap or in-view fallback.

**Building it.** Row with a `::before` black layer at `scaleY(0)` that goes to `1` on `:hover` (or `clip-path`), `color` transition, and the image absolutely placed in the gutter with `opacity` and a small `translateX`. Keep the transition around 300 ms with an ease-out.

## Seen

- [United Carriers](https://unitedcarriers.com/careers), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:41): https://www.instagram.com/p/DgdsqAfKSs0/
