---
title: Morphing image menu
area: Navigation
tags: [motion, menu, imagery]
added: 2026-12-06
---

# Morphing image menu

The menu button morphs into a panel of links with photos, and every click morphs it again with new photos.

![frames](../media/morphing-image-menu-1.jpg)

**What it is.** Opening the menu doesn't swap one screen for another: the small button stretches into a panel holding the links and a few image tiles. Clicking a link morphs the same panel again into the next set of images, so the menu feels like one object changing shape rather than a list appearing.

**Why it works.** Continuity. Because the panel never disappears, the eye follows it and the site feels physical. The images make a menu, which is normally pure text, a preview of what's behind each link.

**Where it fits.** Brand sites with strong photography, studios, product lines where each section has a hero image. Overkill for a docs site.

**Building it.** Shared-element or FLIP animation (View Transitions API, Framer Motion `layout`, GSAP Flip). Preload the images or the morph stutters.

## Seen

- "Accelerate Ahead." site (URL not found yet), shown in @kopp (Kopp, web designer)'s reel "10 navigations that don't feel like AI slop" (2026-12-02, around 0:07): https://www.instagram.com/reel/DgbTe9aIbU8/
