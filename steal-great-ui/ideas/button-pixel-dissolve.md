---
title: Button that fills through a pixel grid
area: Buttons and hover
tags: [button, hover, pixel, dither, mono, cta]
added: 2026-12-09
---

# Button that fills through a pixel grid

An outlined "LEARN MORE →" button in a monospace font; on hover it fills black through a grid of square pixels appearing in random order, and on leave it dissolves back out the same way.

![frames](../media/button-pixel-dissolve-1.jpg)

**What it is.** A rectangular, thin-bordered button on off-white, label in wide-spaced mono caps, arrow in its own cell behind a dashed divider. Hover turns cells of a coarse grid (about 12 px squares) black in a random, quick sequence until the button is solid and the text inverts to white; leaving clears them in another random order. The site's cursor is a small red square, which suits the pixel theme.

**Why it works.** It ties the hover to the brand's look (technical, retro-digital) instead of a stock color fade. The randomness means it never plays the same way twice, but it's still over in about 300 ms, so it doesn't slow anyone down.

**Where it fits.** AI, data and developer tools with a mono or terminal aesthetic; anything pixel- or grid-themed. Pairs with [Content that decodes in through ASCII](ascii-decode-loading.md) and [Shader effects on real HTML](shaders-on-real-html.md).

**Building it.** Lay a CSS grid of small `<span>`s over the button (or draw on a `<canvas>` sized to it). On `mouseenter`, shuffle the cells and set each one's `transition-delay` to a random value from 0 to 250 ms, then toggle a class that sets `background: #000`. Label color flips at about half way. No WebGL needed. Under `prefers-reduced-motion`, do a plain fade.

## Seen

- [HeronAI](https://www.heronai.com/) (site loads; the button wasn't checked live, the page renders with JavaScript), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:14): https://www.instagram.com/p/Dgi0rGOIn31/
