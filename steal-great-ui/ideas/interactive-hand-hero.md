---
title: A hand you interact with runs the site
area: Hero and intro
tags: [3d, hero, storytelling, gamified, interaction]
added: 2026-12-09
---

# A hand you interact with runs the site

The whole site is built around one big animated 3D hand: you tap and hold to make it reach, and each section is something the hand holds out to you.

![frames](../media/interactive-hand-hero-1.jpg)
![frames](../media/interactive-hand-hero-2.jpg)

**What it is.** Zero, a career startup's beta page. It opens on a dreamy painted scene (Greek columns, a lake, falling petals) with a glossy green 3D hand reaching toward a human one, a nod to Michelangelo's Creation of Adam, and a "TAP / HOLD" ring between them. Holding fills the ring and moves you on. Big serif words ("College would", "JOB") pass between the fingers. The next scene is a red theatre curtain where a hand holds up shards of frosted glass, each printed with a grim job-market stat ("50% drop in grad hiring at big tech", "Worst since 1988", "70% of grads aren't working in their field"). An XP counter in the corner goes up as you progress (100 XP, 200 XP), and a progress bar runs across the top.

**Why it works.** One recurring object gives the site a character and a thread: every section is the same hand doing something new, so the story hangs together. Tap-and-hold makes you take part instead of scroll past, and the XP counter makes reading a pitch feel like a game. The stats on glass shards turn dry numbers into objects. It is loud and theatrical; a calm product wouldn't want it.

**Where it fits.** Launches, waitlists and beta pages, campaigns that tell a short argument in a few beats (problem, stakes, answer), anything aimed at students or a young audience. Close in spirit to [physics shapes](physics-shapes.md) (an object you play with) and [scroll-drawn comic](scroll-drawn-comic.md) (a story told in beats).

**Building it.** A rigged hand model (glTF) in three.js / [React Three Fiber](react-three-fiber.md), with a few baked animations (reach, hold up, open) played per step. A painted or rendered backdrop per scene, with particles for the petals. Tap-and-hold is a pointerdown timer that fills an SVG ring and advances a step machine. The glass shards are planes with a transmission material and text textures. The hand model and the art direction are the expensive parts; the interaction logic is small.

## Seen

- [Zero](https://why.zero.university/), shown in @bendoescareer's reel "Which website design effect is your favourite?" (2026-12-02, around 0:11): https://www.instagram.com/p/DgdJBP9xrmX/
- [Zero](https://why.zero.university/), shown in @bendoescareer's reel "All websites are in my bio :)" ("EPIC website effects": dynamic hand) (2026-12-09, around 0:07): https://www.instagram.com/p/Dgt1cI2tKok/
