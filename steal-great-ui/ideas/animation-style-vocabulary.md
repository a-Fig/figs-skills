---
title: 20 animated styles to ask for by name
area: Collage and texture
tags: [vocabulary, styles, animation, shader, prompt]
added: 2026-12-06
---

# 20 animated styles to ask for by name

A vocabulary of twenty named visual styles, each one small enough for an agent to build as a single animated piece from its name alone.

![the twenty styles](../media/animation-style-vocabulary-1.jpg)

**What it is.** A reel of twenty tiny animated demos, each one named, with the point that you can ask Claude for any of them directly. The demos are the starting point; the names are what's worth keeping, because a named style gives a brief a specific look instead of "make it pop".

| Style | What it looks like | Related notes here |
| --- | --- | --- |
| Liquid morph | A glossy blob that slowly changes shape | [liquid chrome logo](liquid-chrome-logo.md), [video in an abstract shape](video-in-abstract-shape.md) |
| ASCII art | A shape drawn and animated in text characters | [shader effects on real HTML](shaders-on-real-html.md), [ASCII decode loading](ascii-decode-loading.md) |
| Holographic foil | A rainbow foil card that shimmers as it tilts | [holographic foil card](holographic-foil-card.md) |
| Bauhaus shapes | Primary-colored circles, triangles and bars rearranging on a grid | |
| Neon glow | Glowing tube lettering with a flicker | [hyperspace tunnel](hyperspace-tunnel.md) |
| Dithering | A shaded form built from one-bit dots | [shader effects on real HTML](shaders-on-real-html.md) |
| Clay 3D | Soft, matte pastel 3D shapes bobbing | [shapes you can knock around](physics-shapes.md) |
| Halftone dots | Print-style dots that swell and shrink | |
| Kinetic typography | Big words sliding, swapping and scrolling in bands | [loader to giant type](loader-to-giant-type.md), [logo letters assemble](logo-assemble-reveal.md) |
| Pixel art | A low-res scene with a little animated character | |
| Particle swarm | Thousands of points swirling in a vortex | [particle object](particle-object.md), [scan dissolves to dust](scan-dissolves-to-dust.md) |
| Risograph print | Flat spot colors with slightly misregistered layers | |
| Glitch effect | Type that splits into offset color channels and slices | |
| Topographic lines | Contour lines that flow and ripple around the cursor | [point-cloud portrait](point-cloud-portrait.md) |
| Glassmorphism | A frosted, translucent card over moving color | |
| Paper cutout | Layered paper hills, sun and boat with soft shadows | [paper cut-out collage](paper-cutout-collage.md) |
| Vaporwave grid | A neon sun over a scrolling magenta perspective grid | |
| Flow fields | Thousands of fine lines following an invisible current | [neon fluid cursor](fluid-cursor.md) |
| Metaballs | Glowing blobs that merge and split like lava lamp wax | |
| Ray-marched fractals | A dense, organic 3D fractal rendered by a shader | [vgpu](vgpu.md) |

**Why it works.** Most of these come from real media (print, old screens, games, architecture, Swiss and Bauhaus design), so they bring history and texture that a default gradient doesn't. Naming the style in a brief gets a specific result, and the list is a quick way to try several directions on the same element before choosing.

**Where it fits.** Hero visuals, loaders, empty states, section dividers, a 404, social images. When ideating, try the same element in three or four of these styles and compare. Several are clichés on their own (glassmorphism, vaporwave, neon): use them with a reason, or combined with something from elsewhere in this file.

A companion list of smaller, page-level details (grain, fluted glass, text scramble, stacking cards, UI sounds) is in [20 UI details to ask for by name](ui-detail-vocabulary.md).

**Building it.** No library needed: each is a single canvas, SVG or WebGL piece an agent can write from the name. For the shader-heavy ones (fractals, metaballs, flow fields), [vgpu](vgpu.md) and [Paper Shaders](https://shaders.paper.design) are good starting points.

## Seen

- Twenty demos, shown in @buildwithbyron (Byron)'s reel "Plenty of animation styles you can get Claude to do for you" (2026-10-16, around 0:00): https://www.instagram.com/reel/Dei6J0AvlXw/
