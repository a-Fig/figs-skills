---
title: Text that flows around moving shapes
area: Typography and layout
tags: [typography, editorial, layout, text-wrap]
added: 2026-12-06
---

# Text that flows around moving shapes

Magazine-style layout on the web: body text wraps tightly around images and shapes, even ones that move, and reflows instantly as they do.

![frames](../media/text-flows-around-shapes-1.jpg)

**What it is.** The reel's demo is an essay page headed "The future of text layout is not CSS": serif columns with a drop cap, the text wrapping around glowing orbs that drift through it. In another, an essay's columns wrap around a large logo set into the page. Another demo "shrinkwraps" chat bubbles to the tightest width that holds their lines.

**Why it works.** Text wrapping around a shape is what makes print feel designed, and the web has mostly given it up because CSS can't do it well. Seeing text move out of an object's way as it passes feels alive in a way nothing else on a page does.

**Where it fits.** Editorial and long-form pages, essays, magazines, product stories where an image sits inside the text, or a hero where the headline flows around the product. Also chat UIs and labels that should fit their text exactly.

**Building it.** [Pretext](https://chenglou.me/pretext/) ([repo](https://github.com/chenglou/pretext)) by Cheng Lou, a long-time React core contributor: fast text measurement and layout in JS that doesn't depend on CSS reflow. Keep the real text in the DOM for accessibility and search.

## Seen

- [Pretext](https://chenglou.me/pretext/), shown in @charles.unemployed (Charles Liu)'s reel "10/10 niche GH libraries to unslop your AI designs (part 1)" (2026-11-19, around 0:28): https://www.instagram.com/reel/Df7mTtgxcId/
