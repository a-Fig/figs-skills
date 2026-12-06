---
title: Live clouds over a real place
area: 3D worlds and galleries
tags: [3d, maps, atmosphere, place]
added: 2026-12-06
---

# Live clouds over a real place

Volumetric clouds rendered live in the browser, drifting over photoreal 3D maps of real places (Mount Fuji, Tokyo, London).

![frames](../media/live-clouds-over-real-places-1.jpg)

**What it is.** An aerial view of a real city or mountain, built from real 3D map tiles, with physically lit clouds and atmosphere that move in real time. It looks like drone footage, but it's live 3D you can fly through, at any time of day.

**Why it works.** A real location carries meaning a made-up 3D scene can't: the visitor recognises it. The live atmosphere (sun angle, clouds, haze) gives a mood that video can't change on the fly.

**Where it fits.** Anything set somewhere real: travel, hotels and retreats, real estate, events, city guides, logistics. A scroll-driven flight from overview down to one site makes a strong hero. Could pair with [camera pull-back reveal](pull-back-reveal.md) run in reverse.

**Building it.** [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) by Takram ([demos](https://takram-design-engineering.github.io/three-geospatial/)), for three.js and React Three Fiber, over photorealistic 3D map tiles. Heavy on the GPU, so it needs a still-image fallback on weak devices.

## Seen

- [three-geospatial](https://github.com/takram-design-engineering/three-geospatial), shown in @charles.unemployed (Charles Liu)'s reel "10/10 niche GH libraries to unslop your AI designs (part 3)" (2026-11-21, around 0:10): https://www.instagram.com/reel/DgAxaTNR1QZ/
