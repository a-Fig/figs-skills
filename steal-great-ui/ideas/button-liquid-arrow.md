---
title: Arrow that pulls away like a drop of liquid
area: Buttons and hover
tags: [button, hover, gooey, arrow, cta]
added: 2026-12-09
---

# Arrow that pulls away like a drop of liquid

A white "Explore more" pill with a small ↗ arrow fused to its end; on hover the arrow stretches away from the pill like a drop of liquid, snaps off into its own circle and turns to point straight ahead (→).

![frames](../media/button-liquid-arrow-1.jpg)

**What it is.** At rest the label pill and the arrow circle are one blob, joined by a thick neck. Hovering pulls the circle a few pixels right; the neck thins like water surface tension and breaks, leaving two separate shapes, and the arrow rotates 45° from ↗ to →. On leave it runs backwards and the drop rejoins the pill.

**Why it works.** The goo makes a flat button feel like a material, and the rotation gives the hover a meaning ("go there now" instead of "somewhere over there"). It's a single, contained moment, so it reads as craft rather than an effect pasted on.

**Where it fits.** Primary CTAs on dark, minimal sites; studios and agencies; anywhere one button carries the page. Too much for a row of ten buttons. Compare the calmer versions in [Arrow circle that docks into the button](button-arrow-circle-dock.md).

**Building it.** The classic "gooey" filter: put pill and circle in one wrapper with an SVG filter (`feGaussianBlur` stdDeviation ~6, then `feColorMatrix` alpha `0 0 0 20 -8`) so the blurred shapes threshold into one blob while close, and two when apart. Animate the circle's `translateX` and the arrow's `rotate(-45deg → 0)` with a springy ease. Keep the label outside the filtered layer so the text stays sharp. Shown from the paid details.so Vault (below), which is a reference only, not something to build with.

## Seen

- [details.so Vault](https://www.details.so/vault) (a paid snippet library, $19/month; the button isn't named on the public page), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:06): https://www.instagram.com/p/Dgi0rGOIn31/
