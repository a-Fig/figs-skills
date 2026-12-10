---
title: Arrow circle that docks into the button
area: Buttons and hover
tags: [button, hover, arrow, pill, cta]
added: 2026-12-09
---

# Arrow circle that docks into the button

A round arrow button that belongs to the pill next to it: in one version it grows out of the pill's side when you hover and tucks back in after; in the other it sits beside the pill and slides into its end, docking there.

![frames](../media/button-arrow-circle-dock-1.jpg)
![frames](../media/button-arrow-circle-dock-2.jpg)

**What it is.**

- *Arrow reveal* (details.so Vault): a black "Discover now" pill on white. On hover a black circle with → emerges from behind the pill's right end and settles just next to it; when the pointer leaves, it slides back in and disappears.
- *Dock* (Delta Cafés): a cream "History of Delta" pill with a separate dark brown arrow circle beside it, on a dark brown page. Hover extends the pill's outline to wrap the circle, and the circle slides left into the pill's end, so the two become one button with the arrow docked inside. Leaving undocks it.

**Why it works.** Both make the arrow feel like a separate part that clips onto the button, like a magnet. The hover changes the shape, not just the color, which is the cheapest way to make a button feel designed. They're calm enough for a heritage or premium brand.

**Where it fits.** Premium consumer brands (coffee, food, hospitality), editorial "read more" links, studio sites. The wilder, gooey take on the same parts is [Arrow that pulls away like a drop of liquid](button-liquid-arrow.md).

**Building it.** Wrapper with the pill and a circle sibling. For the reveal: circle starts `translateX(-100%) scale(0.6)` behind the pill (`z-index` below) and goes to `translateX(0.25rem) scale(1)`. For the dock: animate the pill's `padding-right` up by the circle's width while the circle moves `translateX(-gap)` into it; give the pill a border or background that grows with it. A soft ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`, ~450 ms).

## Seen

- [details.so Vault](https://www.details.so/vault) (paid snippet library, $19/month), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:16): https://www.instagram.com/p/Dgi0rGOIn31/
- [Delta Cafés](https://deltacafes.com/), same reel (around 0:19): https://www.instagram.com/p/Dgi0rGOIn31/
