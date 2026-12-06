---
title: Draw to enter
area: Hero and intro
tags: [intro, interaction, gesture, webgl]
added: 2026-12-06
---

# Draw to enter

There is no enter button: you draw a zero on screen like wiping a foggy window, close the loop and the site opens.

![frames](../media/draw-to-enter-1.jpg)

**What it is.** The first screen is a frosted green-marble surface with a small prompt and a glowing hand. You drag the cursor (or a finger) and your stroke wipes the frost away, leaving a bright glowing edge. When the stroke closes into a loop the hole blooms to fill the screen, goes white, and the site is there.

**Why it works.** The entrance is something you do instead of something you click, so it is remembered. Wiping a window is a gesture everyone already knows, so it needs no instructions beyond one line. It also doubles as a tiny onboarding: the site has taught you that drawing and dragging do things here.

**Where it fits.** Campaign sites, story-led experiences, portfolios, anything where the first ten seconds are the point. Poor fit for utilitarian sites where people just want in; give it a skip link and a keyboard/reduced-motion fallback.

**Building it.** Record the pointer path on a canvas and use it as a mask (a growing alpha/frost texture) over the frosted layer. To detect the loop, sum the stroke's turning angle and check it is near 360 degrees, roughly round, and that the end meets the start; the ZERO write-up says it scores angle, roundness and closure. On success, animate the mask radius out to cover the viewport and swap in the page. Plain 2D canvas is enough; WebGL only adds the frost and glow.

## Seen

- Probably ZERO (an interactive narrative; Codrops write-up: https://tympanus.net/codrops/2026/07/17/zero-the-engineering-behind-a-defiant-interactive-narrative/ , live URL not found yet; the match is from the Codrops description of a "draw a zero" lock with frost spreading from the stroke, not confirmed against the footage), shown in @niki.aroca (Niki Aroca)'s reel "7 hero sections that don't feel like templates" (2026-12-05, around 0:05): https://www.instagram.com/reel/DgkeXDjoEe9/
