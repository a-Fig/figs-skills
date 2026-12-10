---
title: Footer wordmark whose letters turn into photos
area: Footers
tags: [footer, typography, hover, image, wordmark]
added: 2026-12-09
---

# Footer wordmark whose letters turn into photos

The footer is a giant "HABITAT" in heavy dark green; hover a letter and it's replaced by a photo the same size, so the word becomes a strip of their work as you run the mouse along it.

![frames](../media/hover-image-letters-footer-1.jpg)

**What it is.** Cream footer, small links above and below, and the agency name set edge to edge in a bold sans. Each letter is a hover target: on hover the glyph disappears and a photo (a campaign shot, a portrait, product) fills its box, then the letter returns when you move on. Sweeping across the word plays a little slideshow.

**Why it works.** The wordmark is usually dead weight at the bottom of a page; here it becomes a hidden portfolio. It's playful without moving anything until you ask, and it rewards the people who get to the end.

**Where it fits.** Agencies, photographers, brands with lots of good imagery and a short name. Related: [Cursor X-ray reveal](cursor-xray-reveal.md) (the cursor uncovers a second layer) and [Stretching letters footer](stretching-letters-footer.md).

**Building it.** Wrap each letter in a span with a fixed box (`display: inline-grid`), stack an `<img>` with `object-fit: cover` in the same cell at `opacity: 0`, and on `:hover` swap the opacities (or a quick `clip-path` wipe). Preload the images. On touch, cycle the photos automatically or on tap.

## Seen

- [Agency Habitat](https://agencyhabitat.com/), shown in @kopp (Kopp, web designer)'s reel "7 footers that don't feel like AI slop" (2026-12-08, around 0:59): https://www.instagram.com/p/DgtEFA2ItQ-/
