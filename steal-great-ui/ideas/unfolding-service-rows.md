---
title: Service rows that unfold as you scroll
area: Lists and services
tags: [list, services, scroll, 3d]
added: 2026-12-09
---

# Service rows that unfold as you scroll

Under a huge "SERVICES" heading, each row starts folded flat like a closed paper strip and swings open toward you as it scrolls into view.

![frames](../media/unfolding-service-rows-1.jpg)

**What it is.** A plain four-column list: number, service name in a big serif, small red tags (key visuals, kits, packaging), a paragraph, and one image on the right. Each row is hinged at its top edge and starts tilted back almost to flat, so you see a thin squashed strip. As it reaches the viewport it rotates down to face you, one row after another, like pages of a flip chart falling open.

**Why it works.** The content is a completely ordinary services table, but the fold makes every row arrive as its own small event, which slows the reader down on each service. It reads as physical paper, not a fade-in, so it doesn't feel like a template's default reveal.

**Where it fits.** Agencies and studios with four to six services; any list with a few heavy rows. Too much for a long list. Pairs with a big condensed heading like the one here.

**Building it.** Give the list `perspective` and each row `transform-origin: top; transform: rotateX(-80deg)`, then scrub it to `0deg` with GSAP ScrollTrigger (or CSS `animation-timeline: view()`) as the row enters. Add a little darkening while folded to sell the depth. Respect `prefers-reduced-motion` by rendering rows flat.

## Seen

- [Graphic Hunters](https://www.graphichunters.com/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:06): https://www.instagram.com/p/DgdsqAfKSs0/
