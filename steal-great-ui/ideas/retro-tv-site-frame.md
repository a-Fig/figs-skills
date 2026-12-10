---
title: The whole site inside a retro TV, projects as tapes
area: Collage and texture
tags: [retro, crt, portfolio, metaphor, physical]
added: 2026-12-09
---

# The whole site inside a retro TV, projects as tapes

The portfolio plays on an old CRT screen, with a running timecode, and each project is a floating VHS tape box you pick up.

![frames](../media/retro-tv-site-frame-1.jpg)

**What it is.** Arc, a designer and Awwwards juror. The whole viewport sits inside the curved, dark glass of a CRT, with scanline sheen and a rainbow-striped logo in the style of an old VHS brand, and a timecode ticking in the header (00:00:29, 00:00:30). Projects are tape cases in a row, tilted in 3D; the one in front shows its cover art (a red "REMY" poster), the ones behind are dimmed, and moving the cursor brings the next one forward. A short mono caption under each says what it was ("Built to get the work seen, and recognised with four CSSDA awards").

**Why it works.** One strong metaphor, carried all the way through: screen, timecode, tapes. It gives a personal site a memorable object without getting in the way, and the dark, slightly grainy look feels made, not generated.

**Where it fits.** Personal portfolios, film and music, game studios, a campaign with a nostalgic angle. Any physical metaphor works the same way (records in a crate, books on a shelf, polaroids). Related to [shader effects on real HTML](shaders-on-real-html.md) (whose library has a VHS effect) and the retro styles in [20 animated styles](animation-style-vocabulary.md).

**Building it.** A CRT frame as an overlay (an SVG/PNG bezel plus a CSS or shader pass for barrel distortion, scanlines and vignette), the content underneath as normal HTML. Tape cases as CSS 3D cards or simple three.js boxes with cover textures, swapped by pointer position or scroll. The timecode is just a clock since page load.

## Seen

- [Arc](https://www.arcmarumo.com/), shown in @bendoescareer's reel "Which website design effect is your favourite?" (2026-12-02, around 0:21): https://www.instagram.com/p/DgdJBP9xrmX/
