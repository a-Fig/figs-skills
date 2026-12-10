---
title: Brush stroke that paints itself across the hero
area: Hero and intro
tags: [hero, ink, handmade, reveal, calligraphy]
added: 2026-12-09
---

# Brush stroke that paints itself across the hero

A real calligraphy brush sweeps across a sheet of rice paper and leaves a wet black ink circle behind it, in one stroke.

![frames](../media/brush-stroke-paints-itself-1.jpg)

**What it is.** The hero of a demo page for Bokudō, a Kyoto calligraphy school: a curled scroll of rice paper with vertical kanji and a red seal, on black. A photographic brush comes in from the corner, dips and draws an enso (the Zen circle) in one continuous stroke, with dry-brush streaks at the end, then lifts away. Under it, big black serif: "One stroke. No undo." and a red "Book a class" button.

**Why it works.** The effect is the message: one stroke, no undo. Watching a hand-made mark appear in real time makes the page feel handmade, which is exactly what the subject is about. It's also a single, short animation, so it doesn't get in the way once it's done.

**Where it fits.** Craft, art schools, studios, tea and food brands, anything handmade; signatures and logos drawn on load; a "sign here" moment in onboarding. Related to [draw to enter](draw-to-enter.md) (the visitor draws instead of watching) and part of the [stacked shader scenes](stacked-shader-scenes.md) recipe.

**Building it.** Cheapest: an SVG path of the stroke, revealed with `stroke-dashoffset`, used as a mask over a high-resolution ink texture so the edges stay dry and uneven; move a brush PNG along the same path (`getPointAtLength`). Richer: a canvas that stamps a bristle texture along the path with pressure-driven width. Or render it once as a transparent video. Run it once, and show the finished circle for reduced motion.

## Seen

- Bokudō demo page (built for the reel, no live URL), shown in @charles.unemployed (Charles Liu)'s reel "Make your page feel like a real object" (2026-12-06, around 0:05): https://www.instagram.com/p/DgnSFKdxbBO/
