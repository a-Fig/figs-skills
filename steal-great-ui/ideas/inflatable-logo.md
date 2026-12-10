---
title: Inflatable logo
area: Hero and intro
tags: [logo, 3d, intro, webgl, motion]
added: 2026-12-06
---

# Inflatable logo

A small "X2" inflates like a balloon until it fills the screen and you can see the creases in the fabric.

![frames](../media/inflatable-logo-1.jpg)

**What it is.** On a warm beige page, the studio's logo (X2) sits small in the middle as a puffy, padded 3D object with a neon yellow-green rim. It swells, the puffs and pinch lines grow clearer, and at full size the letters are huge quilted pillows with visible seams. A slim dark nav pill sits at the bottom.

**Why it works.** A flat logo becomes a physical thing, which is a memorable way to open and says "we make things with a lot of care". The one acid colour against beige keeps it from reading as a plain 3D render.

**Where it fits.** Design studios, fashion, playful consumer brands. A sibling of [Liquid chrome logo](liquid-chrome-logo.md): both turn a flat mark into a material. The print version of the look has a name, "inflatable type" (not "bubble letters"), in [the poster style vocabulary](graphic-design-style-vocabulary.md); use that name when asking an image model for a still or a texture to start from.

**Building it.** Model the letters as inflated meshes in Blender (cloth or pressure simulation, or sculpt puffs and creases) and render a short loop; a pre-rendered video or image sequence scrubbed on load or scroll is far cheaper than live 3D. For live, three.js with a displacement and normal map from a quilted texture, animating scale and a "puffiness" displacement amount.

## Seen

- [Times Two](https://timestwo.design/) (a brand and digital design practice; the X2 inflatable is matched from the site's name and the reel, not confirmed live), shown in @niki.aroca (Niki Aroca)'s reel "7 hero sections that don't feel like templates" (2026-12-05, around 0:13): https://www.instagram.com/reel/DgkeXDjoEe9/
