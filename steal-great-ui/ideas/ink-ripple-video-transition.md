---
title: Ripple transition between full-screen videos
area: Scroll and storytelling
tags: [video, transition, scroll, shader, text-scramble]
added: 2026-12-09
---

# Ripple transition between full-screen videos

A production studio's home is one full-screen video at a time; scrolling melts it into the next with a wavy, inky distortion while the project title scrambles into the new one.

![frames](../media/ink-ripple-video-transition-1.jpg)
![frames](../media/ink-ripple-video-transition-2.jpg)

**What it is.** First Frame, a Paris production company. Each project is a looping full-bleed video (a tennis player for Weward, a laughing woman on a bike for Vinted, kids with a purple puzzle for Magasins U). The overlay stays the same: a mono tagline ("Every story starts with a first frame. Creative production Paris"), the client tag, a big project title, the director's name in a white box, the year and "Discover". On scroll, the outgoing video breaks into a liquid, ink-in-water warp with color fringes, the next one comes through it, and the title's letters scramble through random characters before settling.

**Why it works.** The page is only the work, with no grid of thumbnails, and the transition is the brand: a film company showing a cut you can't do with CSS. The text scramble ties the type to the same moment, so title and image change as one.

**Where it fits.** Film, production and post houses, photographers, music videos, any portfolio whose work is video. Also a strong hero carousel. Pairs with [shrinking hero](shrinking-hero.md) for the way into the rest of the site.

**Building it.** Two video textures on a full-screen plane, blended in a fragment shader by a noise-displaced mask that sweeps over a progress value (curl or simplex noise offsets the UVs, plus a slight RGB split). Drive progress from wheel or swipe, with snap. The scramble is a few lines of JS (or GSAP's ScrambleText). Preload the next video so the cut never shows a blank frame.

## Seen

- [First Frame](https://firstframe.fr/), shown in @bendoescareer's reel "Which website design effect is your favourite?" (2026-12-02, around 0:17): https://www.instagram.com/p/DgdJBP9xrmX/
