---
title: Real 3D scan that dissolves into dust
area: 3D worlds and galleries
tags: [3d, gaussian-splatting, particles, scroll, reveal]
added: 2026-12-06
---

# Real 3D scan that dissolves into dust

A photoreal 3D scan of a real place or object, rendered live in the browser, that can crumble away into drifting dust.

![frames](../media/scan-dissolves-to-dust-1.jpg)

**What it is.** Gaussian-splat scans (a captured tower over San Francisco, an AI-generated painterly valley, a scanned object) rendered in three.js. The reel's showpiece is an object breaking apart into a cloud of colored particles from the top down.

**Why it works.** Scans look real in a way modelled 3D rarely does, because they are captures of the real thing. Dissolving one turns that realism into a moment: something solid becomes dust, or dust gathers into something solid.

**Where it fits.** A hero that reveals itself as you scroll (dust gathers into the product or place), a transition between sections, a product made of its materials. Pairs with [particle object](particle-object.md) and [point-cloud portrait](point-cloud-portrait.md), which use the same "made of points" idea with drawn shapes instead of scans.

**Building it.** [Spark](https://sparkjs.dev) ([repo](https://github.com/sparkjsdev/spark)), a Gaussian-splatting renderer for three.js from World Labs, Fei-Fei Li's company. Scans come from phone capture apps or World Labs' generated worlds. Splats are heavy files, so lazy-load them behind a poster image.

## Seen

- [Spark](https://sparkjs.dev), shown in @charles.unemployed (Charles Liu)'s reel "10/10 niche GH libraries to unslop your AI designs (part 1)" (2026-11-19, around 0:04): https://www.instagram.com/reel/Df7mTtgxcId/
