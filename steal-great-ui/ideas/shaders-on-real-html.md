---
title: Shader effects on real HTML (ASCII, dither, shatter)
area: Collage and texture
tags: [shader, ascii, dither, html-in-canvas, texture]
added: 2026-12-06
---

# Shader effects on real HTML (ASCII, dither, shatter)

Shader effects running over live HTML, so a real button or card can shatter like glass, catch fire, or render as ASCII art or dithered pixels.

![frames](../media/shaders-on-real-html-1.jpg)

**What it is.** A component library where each effect wraps real HTML: a "classified dossier" card that's real text with a glitchy shader over it, a rubber duck rendered as live 3D, as ASCII characters, or as one-bit dithering. The page stays real HTML underneath (selectable, accessible), with the shader as a layer.

**Why it works.** Texture is the quickest way out of the flat, smooth AI look. ASCII and dithering borrow from old screens and print, which feel handmade and specific. Doing it on real HTML means it can apply to the UI itself, not only to a picture.

**Where it fits.** Hero visuals, a single card or button that should feel alive, tech and security brands (the dossier), retro or editorial looks. One textured element per page is plenty.

**Building it.** [Canvas UI](https://canvasui.dev) ([repo](https://github.com/DavidHDev/canvas-ui)) by DavidHDev, for React, Vue, Svelte, Solid and vanilla JS. Every effect ships as WebGL and as WebGPU via [vgpu](vgpu.md), and it uses the same HTML-in-Canvas approach as the [3D page fly-through](3d-page-flythrough.md).

## Seen

- [Canvas UI](https://canvasui.dev), shown in @charles.unemployed (Charles Liu)'s reel "10/10 niche GH libraries to unslop your AI designs (part 1)" (2026-11-19, around 0:14): https://www.instagram.com/reel/Df7mTtgxcId/
- [Canvas UI](https://canvasui.dev), credited with Paper Shaders for the stacked effects in @charles.unemployed (Charles Liu)'s reel "Make your page feel like a real object" (2026-12-06): https://www.instagram.com/p/DgnSFKdxbBO/ (see [stacked shader scenes](stacked-shader-scenes.md))
