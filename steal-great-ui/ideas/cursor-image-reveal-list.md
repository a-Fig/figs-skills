---
title: List with a photo that follows the cursor
area: Lists and services
tags: [list, hover, cursor, image]
added: 2026-12-09
---

# List with a photo that follows the cursor

A list of Paris tours in a serif; hover a row and it floods with a pastel colour while a tilted photo of that tour floats along with your cursor.

![frames](../media/cursor-image-reveal-list-1.jpg)

**What it is.** Rows with a tour name ("Croissant making workshop", "Champagne Seine cruise") and small pill tags, on a cream background. On hover the row fills with its own colour (coral, lilac, sky blue, salmon) and a small rotated photo card appears at the pointer and trails it, swapping to the next tour's photo as you move down.

**Why it works.** The creator calls it common, and it is, but done with care it gives a text list the pull of a gallery without the weight: one image at a time, exactly where you're looking. Here the per-row colours and the slight tilt make it feel like a postcard rack instead of a dev demo.

**Where it fits.** Tours, menus, event lists, project indexes, any list where each row has one strong photo. Related to [Cursor X-ray reveal](cursor-xray-reveal.md) in spirit: the cursor brings up the picture.

**Building it.** One fixed-position image element moved with a lerped `transform` from `pointermove` (rAF loop, ~0.15 easing), its `src` swapped per row with a quick scale/fade, a small `rotate` driven by horizontal velocity. Row colour via a `--row-color` custom property on hover. Hide on touch, where a thumbnail in the row is better.

## Seen

- [Paris by Emily](https://www.parisbyemily.com/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:54): https://www.instagram.com/p/DgdsqAfKSs0/
