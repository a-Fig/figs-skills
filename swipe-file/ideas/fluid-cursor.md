---
title: Neon fluid that follows the cursor
area: Cursor and pointer
tags: [cursor, webgl, fluid, background]
added: 2026-12-06
---

# Neon fluid that follows the cursor

Moving the mouse pours glowing, smoke-like neon fluid that swirls and fades on a black background.

![frames](../media/fluid-cursor-1.jpg)

**What it is.** A real-time fluid simulation: the cursor injects color and velocity, and the colors billow, curl and dissipate like ink or smoke in water. Clicking splashes in a burst.

**Why it works.** It's addictive in a way few web effects are; people keep moving the mouse just to watch it. It came out in 2019 (a Hacker News hit) and still holds up.

**Where it fits.** An interactive background behind short copy, a 404 page, music and event sites, a playful easter egg. Too loud behind anything people need to read. The same simulation is the engine behind subtler effects: the [cursor X-ray reveal](cursor-xray-reveal.md) uses a fluid trail as its mask, and the [liquid gradient you stir](liquid-gradient-cursor.md) is a calmer cousin.

**Building it.** [WebGL Fluid Simulation](https://paveldogreat.github.io/WebGL-Fluid-Simulation/) by Pavel Dobryakov ([repo](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation)). Tune down the colors, splat size and dissipation to make it background-quiet.

## Seen

- [WebGL Fluid Simulation](https://paveldogreat.github.io/WebGL-Fluid-Simulation/), shown in @charles.unemployed (Charles Liu)'s reel "10/10 niche GH libraries to unslop your AI designs (part 3)" (2026-11-21, around 0:32): https://www.instagram.com/reel/DgAxaTNR1QZ/
