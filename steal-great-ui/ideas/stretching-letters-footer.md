---
title: Footer wordmark whose letters stretch
area: Footers
tags: [footer, typography, scroll, wordmark]
added: 2026-12-09
---

# Footer wordmark whose letters stretch

The site is called "Normal is Boring", and the footer's huge "BORING" melts downward as you scroll into it, each letter stretching to a different length.

![frames](../media/stretching-letters-footer-1.jpg)

**What it is.** A cream page with a big high-contrast serif wordmark. At rest in the footer it reads "BORING" normally. Scrolling back up (or into the footer from above), each letter's lower half stretches vertically by its own amount, so the word looks like dripping or pulled taffy; the letters snap back to normal as the footer settles. Contacts, Instagram and a pill button sit above it.

**Why it works.** The name says normal is boring, and the footer literally refuses to stay normal. It's a brand joke told in type, and it only works because it's the client's own word. A tall didone serif makes the stretch look elegant instead of glitchy.

**Where it fits.** Studios and brands with a short, characterful name and a confident typeface. A generic product name stretched for no reason would just look broken.

**Building it.** Split the word into spans (or SVG glyphs) and scrub each one's `scaleY` from about 3 to 1 with `transform-origin: top`, using per-letter end values and ScrollTrigger. For a real "stretch only the stem" look, draw each letter as an SVG with a middle segment you lengthen, or use a variable font with a height axis.

## Seen

- [Normal is Boring](https://normalisboring.es/), shown in @kopp (Kopp, web designer)'s reel "7 footers that don't feel like AI slop" (2026-12-08, around 0:24): https://www.instagram.com/p/DgtEFA2ItQ-/
