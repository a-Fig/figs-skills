---
title: Project row whose thumbnails grow and multiply on hover
area: Lists and services
tags: [list, projects, hover, gallery]
added: 2026-12-09
---

# Project row whose thumbnails grow and multiply on hover

"Featured digital work" lists projects as rows of small thumbnails; hover a row and its images get bigger and more of them slide in from the right.

![frames](../media/hover-row-gallery-grows-1.jpg)

**What it is.** On a near-black page, each project is a row: a tiny label on the far left (name, year) and a cluster of thumbnails on the right (logo tiles, app screens, colour swatches, packaging). Hovering a row scales its thumbnails up and adds extra ones that were hidden, so the row turns into a short strip of the case study. Other rows stay small.

**Why it works.** It previews a whole case study in one gesture: you see the breadth of the work (logo, palette, screens) before clicking. The resting state is calm and tidy, and the hover feels like pulling the project out of a drawer.

**Where it fits.** Branding and digital studios, portfolios where each project has many small assets rather than one hero shot.

**Building it.** A flex row of images with `flex: 0 0 var(--w)`; on hover change `--w` and reveal the overflow items (`max-width` from 0, or a `clip-path` on the container), staggering with `transition-delay: calc(var(--i) * 40ms)`. FLIP (GSAP Flip) gives the smoothest resize.

## Seen

- [Griflan](https://griflan.com/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 1:06): https://www.instagram.com/p/DgdsqAfKSs0/
