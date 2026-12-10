---
title: Label rolls over while the button changes color
area: Buttons and hover
tags: [button, hover, text, color, cta]
added: 2026-12-09
---

# Label rolls over while the button changes color

A big rounded green "Learn More" button; on hover the label rolls up out of view and a fresh copy rolls in from below, while the button turns from green to yellow.

![frames](../media/button-text-rollover-1.jpg)

**What it is.** The label is two stacked copies inside a clipped line. Hover slides both up one line height, so the original exits through the top and the copy arrives from the bottom; at the same time the background tweens from a fresh green to a warm yellow, and back on leave. On the site it's paired with a custom cursor (a small blue dot).

**Why it works.** The roll gives a plain button a tactile "flip" without changing its shape, and the color change makes the state obvious from across the room. It's the most widely usable of these buttons: cheap to build, works on any shape, and is calm enough for a whole site.

**Where it fits.** Food, drink and consumer brands with a bright palette; any site that wants one consistent hover for every button. Same text roll works on nav links.

**Building it.** `<span class="roll"><span>Learn More</span><span aria-hidden="true">Learn More</span></span>` with `overflow: hidden; height: 1lh` and `display: grid` on the outer span; on hover `translateY(-100%)` both inner spans. For a stagger, split into letters and add a 15 ms delay per letter. Transition `background-color` alongside, ~400 ms ease-out.

## Seen

- [Viru](https://virugroup.com/) (site loads; the button wasn't checked live), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:21): https://www.instagram.com/p/Dgi0rGOIn31/
