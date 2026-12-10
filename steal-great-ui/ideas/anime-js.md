---
title: Anime.js, an animation engine
area: Tools and libraries
tags: [animation, javascript, svg, timeline, free]
added: 2026-12-09
---

# Anime.js, an animation engine

A small, free JavaScript animation library that moves anything: CSS, SVG, DOM attributes, JS objects. Its own site shows a dot grid that pulses into a sphere and an exploded line drawing of a machine.

![frames](../media/anime-js-1.jpg)

**What it is.** A general animation engine with timelines, staggering (one setting offsets an animation across hundreds of elements, which is how the dot-grid waves on its homepage work), SVG line drawing and morphing, springs, draggables and scroll-linked animation.

**Why it matters.** Many ideas in this file are choreography: things moving in sequence or in waves. Staggers and timelines are the tools for that, and Anime.js makes them short to write. It's an alternative to GSAP and Motion; pick whichever the project already uses rather than adding a second.

**Where it fits.** Intros and loaders ([logo letters assemble](logo-assemble-reveal.md), [loader slides up to giant type](loader-to-giant-type.md)), line drawings that draw themselves, dot and grid patterns, SVG illustration in [isometric explainer figures](isometric-explainer-figures.md).

**Using it.** [animejs.com](https://animejs.com) ([repo](https://github.com/juliangarnier/anime)). Free, MIT, `npm i animejs` (version 4 and up uses named imports like `animate`, `createTimeline`, `stagger`; older tutorials use `anime()` and are out of date).

## Seen

- [Anime.js](https://animejs.com), shown in @bendoescareer's reel "Five websites every vibe coder should know :)" (2026-11-25, around 0:25): https://www.instagram.com/p/DgKmsp3xCkv/
