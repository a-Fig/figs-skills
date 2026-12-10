---
title: Zero-gravity portfolio
area: Hero and intro
tags: [3d, portfolio, floating, playful, cutout]
added: 2026-12-09
---

# Zero-gravity portfolio

A cut-out photo of the designer floats mid-air in the middle of a white page, with their work hanging around them like objects in space.

![frames](../media/zero-gravity-portfolio-1.jpg)

**What it is.** A thumbnail and cover designer's portfolio (6GStudio, Paris): on plain white, a full-body photo of him jumping, arms up, in black with red shoes, fills the center. Around him float tilted 3D cards of his work (esports posters, album covers, award graphics), a row of client logos (Ubisoft, Karmine Corp, Popcorn), and the usual nav and category filters at the top. The cards drift and turn slowly; the cursor leaves a glitchy pink pixel trail, and a "Zero gravity" switch in the corner controls the floating.

**Why it works.** The person is the brand, so putting him in the middle, mid-jump, says energy before any copy does. The work becomes physical things hanging in the air rather than a grid of thumbnails, and the white background keeps it from feeling cluttered. The switch is a nice touch: it names the effect and lets people turn it off.

**Where it fits.** Personal portfolios, creators, musicians, athletes, any brand built on one person. A busier, more personal cousin of the [floating product gallery](floating-product-gallery.md) and the [paper cut-out collage](paper-cutout-collage.md). Same family of playful 3D objects as [physics shapes](physics-shapes.md).

**Building it.** A cut-out PNG (or a short alpha video) of the person, centered. Cards as planes in three.js / [React Three Fiber](react-three-fiber.md) with slow noise-driven drift and rotation, or a physics world with zero gravity and a little damping (Rapier) so the cursor can nudge them. The pixel trail is a canvas overlay. Wire the toggle to `prefers-reduced-motion` by default.

## Seen

- 6GStudio portfolio (URL not found: 6gstudio.com is a parked domain), shown in @bendoescareer's reel "All websites are in my bio :)" ("EPIC website effects": zero gravity) (2026-12-09, around 0:15): https://www.instagram.com/p/Dgt1cI2tKok/
