---
title: Scroll zooms you through rooms, one product per room
area: Scroll and storytelling
tags: [scroll, 3d, luxury, product, zoom]
added: 2026-12-09
---

# Scroll zooms you through rooms, one product per room

Each scroll pushes the camera through a doorway into the next room, and every room holds one piece, like a jewellery house's private viewing.

![frames](../media/room-by-room-zoom-gallery-1.jpg)

**What it is.** A Cartier site by the Paris studio 60fps: each room is its own set, in the brand's materials and lighting (a wall of gold tiles for the Panthère watch, nested gold frames in a dark wood corridor for the Tank Louis Cartier, a black night sky for a Panthère jewellery watch). Scrolling zooms straight forward through frames that nest like a tunnel until the next piece fills the view, with its name in thin spaced capitals and a "Découvrir" link.

**Why it works.** One object per room is how luxury is actually shown: nothing competes, and each piece gets its own mood. The zoom-through-frames move is simple, and it makes scrolling feel like walking deeper into a building instead of moving down a page.

**Where it fits.** Luxury and fashion collections, product lines with a few hero items, case-study indexes, exhibitions. Related to [fly through the page in 3D](3d-page-flythrough.md) and [walk-in showroom](walk-in-showroom.md); the difference here is each stop is a separate, art-directed room.

**Building it.** Scroll-driven camera on the z-axis (GSAP ScrollTrigger, or drei's `ScrollControls` in [React Three Fiber](react-three-fiber.md)). Each room can be a 3D set, or a cheaper stack of pre-rendered layers (frames as transparent PNGs scaled up in sequence) so it runs well on phones. Snap at each room so a product is never caught halfway.

## Seen

- Cartier (staging site at cartier-waw-0225.dev.60fps.fr, password-protected; studio: [60fps](https://60fps.fr/)), shown in @bendoescareer's reel "Which website design effect is your favourite?" (2026-12-02, around 0:06): https://www.instagram.com/p/DgdJBP9xrmX/
