---
title: White plaster relief that rises under the cursor
area: Cursor and pointer
tags: [cursor, relief, texture, monochrome, webgl]
added: 2026-12-09
---

# White plaster relief that rises under the cursor

The background is a flat white wall; wherever the cursor goes, carved plaster shapes (branches, deer, flowers) push up out of it in relief.

![frames](../media/plaster-relief-cursor-1.jpg)

**What it is.** Immersive Garden's site: an all-white page with project images floating over it. The wall behind is white plaster with sculpted forms (vines, animals, a rose) that are nearly invisible at rest and swell out where the cursor passes, lit from the side so they cast soft shadows, then sink back. Scrolling brings the next project card up over the same wall.

**Why it works.** It's texture without color: everything stays white and quiet, so the work in color sits on top cleanly, yet the page feels carved and expensive. Revealing the relief under the cursor gives the visitor a small discovery on an otherwise empty background. It reads as craft, the opposite of a flat default.

**Where it fits.** Studios, architecture and interiors, galleries, luxury and beauty brands, anything that wants a calm white page that still rewards moving the mouse. A quieter cousin of the [cursor X-ray reveal](cursor-xray-reveal.md) (also a cursor-driven mask over a hidden layer).

**Building it.** A full-screen plane with a height map (the relief, sculpted or generated as a normal + depth map). Paint the cursor into an offscreen trail texture that fades over time (the same trail used by the X-ray reveal and [fluid cursor](fluid-cursor.md)), and use it to scale the height map's strength in the shader: normal-mapped lighting with a low sun angle sells the plaster. Two still images (flat and full relief) blended by the trail mask is a cheaper version.

## Seen

- [Immersive Garden](https://immersive-g.com/), shown in @bendoescareer's reel "Which website design effect is your favourite?" (2026-12-02, around 0:01): https://www.instagram.com/p/DgdJBP9xrmX/
