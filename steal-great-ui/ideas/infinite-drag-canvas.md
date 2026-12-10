---
title: Infinite wall of work you drag in any direction
area: 3D worlds and galleries
tags: [gallery, drag, portfolio, canvas]
added: 2026-12-09
---

# Infinite wall of work you drag in any direction

The homepage is an endless wall of project photos; you grab it and throw it in any direction, and it never runs out.

![frames](../media/infinite-drag-canvas-1.jpg)

**What it is.** garcy.studio's home: a dark, tiled grid of large, moody project photos (packaging, phones, T-shirts, posters, people), each labelled with the client name and a small mono list of services. Drag anywhere to pan; the grid wraps around so it repeats forever, with inertia when you let go. Hovering a tile lights it and dims the rest. Small controls float on top: "Back / Continue", a sound toggle, play/pause, and a ⌘K button.

**Why it works.** It shows the whole body of work at once, as a place you wander, rather than a list you scroll. Dragging in two directions feels freer than scrolling in one, and the wraparound means there's no end to hit. Because the tiles are real photos of real work in use, the wall itself reads as proof.

**Where it fits.** Studios, photographers, illustrators, product catalogues with strong imagery, moodboards, an archive page. Flat cousin of the [curved drag gallery](curved-drag-gallery.md); for fewer, bigger pieces, see [photo spiral](photo-spiral.md). Needs a plain list view too, for people who just want to find one project.

**Building it.** A grid of tiles positioned with transforms; track a drag offset with inertia, and place each tile at `((x + offset) mod totalWidth)` so it wraps. DOM is fine for a few dozen tiles; for hundreds, or for a slight lens distortion at the edges, draw it in WebGL (an OGL or three.js plane grid). Lazy-load images by what's in view.

## Seen

- [garcy.studio](https://www.garcy.studio/), shown in @bendoescareer's reel "All websites are in my bio :)" ("EPIC website effects": infinite gallery) (2026-12-09, around 0:10): https://www.instagram.com/p/Dgt1cI2tKok/
