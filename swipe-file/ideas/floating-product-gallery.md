---
title: Floating gallery around a short headline
area: Hero and intro
tags: [3d, parallax, minimal, whitespace]
added: 2026-12-06
---

# Floating gallery around a short headline

Tiny product shots (here, sculpted stones) drift around one short headline, and the middle is left empty.

![frames](../media/floating-product-gallery-1.jpg)

**What it is.** A soft grained gradient page, a four-line nav, and one headline ("Strategy, Content & Design for brands", with *for brands* in italic serif). Four or five rendered stones float around the edges at different sizes and drift slowly, with parallax and a gravity-like response to the cursor.

**Why it works.** Restraint: only the headline and a few objects, with plenty of space, so every element feels chosen. The floating objects add depth and life without competing with the copy, and they can stand in for the work (products, materials, mood).

**Where it fits.** Studios, product brands, portfolios. Related to [Shapes you can knock around](physics-shapes.md), but quieter.

**Building it.** Render the objects as transparent PNGs or WebP (or small three.js meshes), place them around the viewport edge, and give each its own slow sine drift and a different parallax depth against the pointer or scroll. Keep the headline to one short sentence and set the objects at least a headline-width away from it.

## Seen

- [ELEF](https://www.elef.studio/) (brand transformation studio; Awwwards element https://www.awwwards.com/inspiration/floating-hero-elef), shown in @niki.aroca (Niki Aroca)'s reel "7 hero sections that don't feel like templates" (2026-12-05, around 0:33): https://www.instagram.com/reel/DgkeXDjoEe9/
