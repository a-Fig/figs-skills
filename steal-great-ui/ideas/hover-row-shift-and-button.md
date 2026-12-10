---
title: Service row that shifts and grows a button on hover
area: Lists and services
tags: [list, services, hover, easing, dark]
added: 2026-12-09
---

# Service row that shifts and grows a button on hover

On a black page, hovering a service lifts it onto a dark grey panel, nudges the text over, shows a blue button and plays a small video beside it, all with very soft easing.

![frames](../media/hover-row-shift-and-button-1.jpg)

**What it is.** A short list of services in large light type (Content production, Creative development, Pre production, Technical workflows) with one line of description each. The active row gets a slightly lighter panel behind it, its text slides a few pixels right, a solid blue pill button fades in under it, and a media clip (a portrait, a glowing ring) appears at the right. The others stay flat and dim.

**Why it works.** Nothing here is a big effect; it's that every small change moves together on one long, smooth curve, which is what reads as quality. The single blue accent only shows up on the row you're on, so it works as a pointer. See [Two quiet colors, one loud accent](complementary-accent.md).

**Where it fits.** Studios and production companies, dark premium brands, any list where each row has a reel or clip to show.

**Building it.** One shared transition on the row's children (`transform`, `opacity`, `background`) with a long ease such as `cubic-bezier(0.22, 1, 0.36, 1)` over 500 to 700 ms. Media is a muted `<video>` that plays on `mouseenter` and pauses on leave. On touch, make the in-view row the active one.

## Seen

- [Kaleida](https://kaleida.com/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:47): https://www.instagram.com/p/DgdsqAfKSs0/ (kaleida.com sits behind a bot check, so the URL comes from the logo in the video and search results, not a page load.)
