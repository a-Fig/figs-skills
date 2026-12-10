---
title: Stack two or three effects until the page feels like an object
area: Collage and texture
tags: [shader, method, hero, parallax, texture]
added: 2026-12-09
---

# Stack two or three effects until the page feels like an object

One shader effect on a hero looks flat; add a second that gives it depth or light, and the page turns into something physical. Three full pages built this way.

![frames](../media/stacked-shader-scenes-1.jpg)
![frames](../media/stacked-shader-scenes-2.jpg)

**What it is.** A method, shown as three before/afters. Each hero starts with one or two named effects, he says what's wrong in one word, then adds one more that fixes it:

| Page | Start with | Problem | Add | Result |
| --- | --- | --- | --- | --- |
| Harmattan (Maison Ndar, a West African textile label) | Grainy gradient + prism | "Looks flat" | 3D parallax | A warm, grainy ochre backdrop with refracted light strips, and the model photo shifts in depth with the cursor, so she stands off the page |
| Bokudō (a Kyoto calligraphy school) | Background text (vertical kanji on rice paper) + 3D bend (the paper curls like a scroll) | "Looks empty" | Brush stroke | A real ink brush paints an enso circle across the paper; see [brush stroke that paints itself](brush-stroke-paints-itself.md) |
| Sval (Arctic voyages, "Nine tenths unseen.") | Clouds + 3D parallax over an iceberg at the waterline | "Looks dark" | God rays | Light shafts fall through the water under the cursor and reveal the huge underwater part of the iceberg |

His summary: "Make your page feel like a real object." Each stack mixes a surface (grain, paper, clouds), a depth move (parallax, bend) and a light or hand effect (prism, god rays, brush).

**Why it works.** A single effect reads as a filter laid on top. Surface plus depth plus light is how real things look, so the stack crosses from "effect" to "place". The copy and type stay plain and editorial (a big serif, one button), which lets the image carry it. The diagnosis step ("flat", "empty", "dark") is a useful habit on its own, like [name the flaw, make one specific fix](critique-then-fix-posters.md).

**Where it fits.** Heroes for brands with a strong material or place: fashion and textiles, craft, travel, food, culture. Use the effects to say something about the subject (the ink brush for a calligraphy school, light under the water for "nine tenths unseen"), not just to decorate.

**Building it.** The caption credits [Paper Shaders](https://shaders.paper.design) (free, Apache-2.0, `@paper-design/shaders-react`; has grain gradient, god rays, paper texture, fluted glass and more) and [Canvas UI](https://canvasui.dev) (free for use in apps and sites, MIT + Commons Clause; has clouds, glass, background text). Prism, 3D bend and 3D parallax aren't in either list by those names: build parallax from a depth map (a displacement shader that offsets the photo by depth times cursor position), and the bend as a curved plane. Layer them as separate canvases or passes over a normal HTML hero. He offers a skill for this via "comment EFFECTS"; it isn't public, so it isn't filed. See also [grainy moving gradient](grainy-shader-gradient.md) and [shader effects on real HTML](shaders-on-real-html.md).

## Seen

- Three demo pages (Harmattan, Bokudō, Sval; built for the reel, no live URLs), shown in @charles.unemployed (Charles Liu)'s reel "Make your page feel like a real object" (2026-12-06, around 0:00): https://www.instagram.com/p/DgnSFKdxbBO/
