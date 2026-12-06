---
title: Content that decodes in through ASCII
area: Loading and states
tags: [loading, skeleton, ascii, dither, react]
added: 2026-12-06
---

# Content that decodes in through ASCII

Instead of grey skeleton boxes, content loads as a grid of ASCII characters that shimmers, then decodes into the real text, images and cards in one wave across the page.

![frames](../media/ascii-decode-loading-1.jpg)

**What it is.** While data loads, each card shows an ASCII or dither skeleton shaped like its content. When the data arrives, a character grid sweeps over it and resolves into the real thing: a profile photo, follower counts, a map, a "Join call" button that later becomes "In call". When values update, the old ones scramble out and the new ones decode in. Styles include Decode, Dither, Terminal and Blueprint, plus seasonal ASCII mascots (a spider, ghost and pumpkin for Halloween) for empty or loading cards.

**Why it works.** Skeleton screens are everywhere and look identical across products. This keeps the job (paint instantly and show the shape of what's coming) but turns waiting into a small show. The decode has a technical, hacker-terminal feel that suits developer and data products, and it comes back on every refresh, not just the first load.

**Where it fits.** Dashboards and live data (counts, prices, latency), profile and feed cards, developer tools, AI products where results stream in. Pairs with the texture of [shader effects on real HTML](shaders-on-real-html.md), which offers ASCII and dither looks too. Use it for loading only; on content that's already there it just delays reading.

**Building it.** [ascii-reveal](https://github.com/quanhoangindex/ascii-reveal) by Quan Hoang ([live demo](https://quanhoangindex.github.io/ascii-reveal/), `npm i ascii-reveal`), free and MIT-licensed, for React 17+. Wrap a subtree in `<AsciiReveal loading={isLoading}>` and use `<AsciiSkeleton lines={3} />` as the placeholder. The real content stays in the DOM in its real position, with the scramble drawn on a canvas above it, so there's no layout shift and screen readers always read the real text. `prefers-reduced-motion` and slow devices get a short fade. About 15 KB gzipped, no dependencies.

## Seen

- [ascii-reveal](https://github.com/quanhoangindex/ascii-reveal) v0.3, shown in @quanhoang.ux (Quan Hoang, its author)'s reel "As I promised, the ascii-reveal new version is published" (2026-10-23, around 0:01): https://www.instagram.com/reel/De2OoUexGU_/
