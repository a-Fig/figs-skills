---
title: Viewfinder corners that open on hover
area: Buttons and hover
tags: [button, hover, corners, arrow, cta, fintech]
added: 2026-12-09
---

# Viewfinder corners that open on hover

A white "Book a demo | →" button framed by four small orange corner marks; on hover the marks spread outwards like a camera viewfinder focusing, the button turns warm grey and the arrow slides through its cell.

![frames](../media/button-viewfinder-corners-1.jpg)

**What it is.** A rectangular button with a dashed divider before the arrow cell. Four L-shaped corner brackets sit tight on its corners. Hover pushes each bracket a few pixels out diagonally, shifts the fill from white to a warm grey, and runs the arrow out of the right edge and back in from the left. Leaving snaps the corners back in.

**Why it works.** The brackets frame the button like a target, so the hover reads as "locked on". It's a technical, precise detail that fits finance and data products, and it stays rectangular, so it doesn't fight a serious layout.

**Where it fits.** Fintech, investment and data platforms, engineering tools, anything with a grid or blueprint style. The arrow pass-through is the same move as in [Icon that swaps sides on hover](button-icon-swaps-sides.md).

**Building it.** Four absolutely positioned `<span>`s (or one `::before`/`::after` pair using `border-image` or a four-corner `background` of linear gradients). On hover, `translate` each corner by `±4px` on both axes. Arrow: two copies in an `overflow: hidden` cell, one leaving to `translateX(100%)` while the other enters from `-100%`.

## Seen

- Pools (site not found: the frames show "...investing OS for institutional VC and PE" over a copper grid; pools.xyz, pools.so and usepools.com are other companies), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:18): https://www.instagram.com/p/Dgi0rGOIn31/
