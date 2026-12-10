---
title: Staircase footer
area: Footers
tags: [footer, scroll, shape, color]
added: 2026-12-09
---

# Staircase footer

A pale green footer with a dark green block whose top edge is cut into steps, like a stepped pyramid; the steps slide in from both sides as you scroll, and again at the very bottom.

![frames](../media/staircase-footer-1.jpg)

**What it is.** The light footer holds the link columns (Home, About, Products; Brochures, Certifications; languages; socials). Below them, a dark green band rises in symmetrical steps toward a centred logo and the company address. As the footer scrolls into view, the step blocks slide in horizontally from the left and right edges to build the staircase; the same stepped edge appears at the top of the footer, against the content above.

**Why it works.** One graphic shape, in two brand greens, gives the footer a memorable silhouette with no imagery. The stepped form also echoes terraced fields, which suits an agricultural company. It's simple enough to feel like part of the brand, not an effect.

**Where it fits.** Corporate, agricultural, industrial or institutional sites that need character without photos. Pick a shape that means something for the brand (terraces, waves, a roofline).

**Building it.** The band is a stack of absolutely placed rectangles (or one SVG path); each step is translated from `±100vw` to `0` with staggered ScrollTrigger tweens. A static fallback is just the finished shape via `clip-path: polygon(...)`.

## Seen

- [Virú](https://virugroup.com/) (viru.com.pe redirects there), shown in @kopp (Kopp, web designer)'s reel "7 footers that don't feel like AI slop" (2026-12-08, around 0:50): https://www.instagram.com/p/DgtEFA2ItQ-/
