---
title: Bouncy button whose label tilts
area: Buttons and hover
tags: [button, hover, spring, playful, cta]
added: 2026-12-09
---

# Bouncy button whose label tilts

A blocky blue "MEER OVER ONS" button with a square arrow on its left; on hover the label tips a few degrees off level and the arrow jumps across to the right side, all on a loose spring.

![frames](../media/button-bouncy-tilt-1.jpg)

**What it is.** Two flat blue rectangles: a small square with → and a wide label in condensed caps. Hover sends the arrow square out of the left, the label shifts left and rotates about -3° with an overshoot, and the arrow square pops in on the right with a wobble before settling. Leaving reverses it.

**Why it works.** The tilt is what sells it: a straight-edged corporate-looking button suddenly behaves like a sticker being nudged, which says "we're a playful team" without any illustration. The spring overshoot makes it feel physical rather than tweened.

**Where it fits.** Creative and social-content agencies, youth brands, anything that wants to feel energetic. Wrong for finance or health. The same side swap without the play is in [Icon that swaps sides on hover](button-icon-swaps-sides.md).

**Building it.** Motion's `spring` (or GSAP `elastic.out(1, 0.5)`) on the label's `x` and `rotate` and on two arrow copies (one exiting left, one entering right). In CSS alone, `linear()` easing can fake a spring: `transition: transform 600ms linear(0, 1.2 40%, 0.95 60%, 1)`. Keep the rotation small (2 to 4 degrees).

## Seen

- [Extrafazant](https://www.extrafazant.nl/), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:08): https://www.instagram.com/p/Dgi0rGOIn31/
