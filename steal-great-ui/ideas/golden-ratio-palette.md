---
title: Four-color palette from one color, by the golden ratio
area: Color
tags: [color, palette, accent, hsb, generator]
added: 2026-12-09
---

# Four-color palette from one color, by the golden ratio

Start from one hex code and derive the accent, a light shade and a dark shade with the golden ratio, step by step on a hue wheel and a saturation/brightness square, then see all four on a drinks landing page.

![the four steps](../media/golden-ratio-palette-1.jpg)
![the palette and the finished page](../media/golden-ratio-palette-2.jpg)

**What it is.** A deterministic recipe in HSB (hue, saturation, brightness). The reel's numbers, with the hex values each gives (they match the swatches sampled from the video within a few units):

| Role | Rule | HSB | Hex |
| --- | --- | --- | --- |
| Main | pick it | 175°, 80%, 70% | `#24B3A7` (teal) |
| Accent | turn the hue by the golden angle, 137.5° (175 − 137.5 = 37.5°), and raise brightness | 37.5°, 80%, 95% | `#F2AA30` (amber) |
| Light | same hue; cut saturation by 61.8% (80 → 31%) and move brightness 38.2% of the way to white (70 → 81%) | 175°, 31%, 81% | `#8FCFC9` |
| Dark | same hue and saturation; brightness × 0.382 (70 → 27%) | 175°, 80%, 27% | `#0E4540` |

On the page ("Big Fruit. Bigger Splash.", a made-up soda called Splash) the main teal is the sky gradient, the amber is the one button, and the headline is set in a dark teal. Where the light shade goes isn't clear from the frames.

**Why it works.** Mostly because it's a system, not because of the ratio. The 137.5° turn lands the accent well across the wheel from the main color (not quite opposite), which is the same move as [two quiet colors, one loud accent](complementary-accent.md); the light and dark shades share the main hue, so they read as one family. The golden numbers just make the steps repeatable. Be honest about the cost: a commenter who works on accessibility pointed out the page fails WCAG AA. Checked: white on the teal is 2.6:1 and white on the amber 2.0:1; the dark shade on the teal is only 4.2:1. The dark shade on the amber (5.4:1) and white on the dark shade (10.8:1) pass.

**Where it fits.** When you have one brand color and need a working palette fast, or want an agent to generate palettes reproducibly from a single input. Use the shares from [the 60/30/10 split](color-60-30-10.md) to decide where each goes.

**Building it.** A few lines of code: convert the hex to HSB (or better, OKLCH so the lightness steps look even), apply the four rules, convert back. Then check every text pair for contrast and darken the dark shade or the button text until it passes 4.5:1. Treat 137.5° as one option; try 150-180° too and pick by eye.

## Seen

- A drinks landing page built from one teal, shown in @niki.aroca (Niki Aroca)'s reel "Golden color ratio. Save for next time" (2026-12-09, around 0:04-0:25): https://www.instagram.com/p/DgutYzAoixH/
