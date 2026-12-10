---
title: Antialgorithm, step away from the average pick
area: Tools and libraries
tags: [creativity, method, posters, naming, skill, anti-generic]
added: 2026-12-09
---

# Antialgorithm, step away from the average pick

A bell curve with the tall middle marked "SAFE ZONE: the average best that all of us make", and a skill that makes the model name that pick and then move off it. Six festival posters without it all look alike; six with it don't.

![frames](../media/antialgorithm-skill-1.jpg)

**What it is.** A free skill for creative work (names, story and game ideas, posters, UI). Before answering, the model writes down its first, most average choice, then moves away from it for a reason taken from the project. The README's proof is one prompt run six times: without the skill, six near-identical synthwave sunset posters ("Echo Valley", "Solstice"); with it, a lemon slice on blue, a chalky "SLACK" on black, a red-and-yellow "BOXCARS" with dice. It comes with scripts: `seed.py` rolls a random starting point (a making method, colours, layout, type, a setting, an object) when the brief is thin, and remembers recent seeds so they don't repeat; `moves.py` logs the main move behind each answer so it isn't reused just because it worked last time; `rough.py` shakes an SVG's lines so a hand-made look stops looking plotted; `check.py` renders an SVG at full and icon size and flags text that runs off the edge, hides under a shape or is too small.

**Why it works.** It attacks the actual cause of generic output: a model's first answer is the middle of the distribution. This is the same reason this swipe file exists (see "The swipe file" in `SKILL.md`): the library pulls designs toward specific things real people made, and antialgorithm pushes the model away from the middle by procedure. They combine well: use the swipe file for where to go, and this for refusing the default. The reel is honest that it overshoots: some results aren't legible, so it's a way to generate a spread of variants and pick, not a one-shot answer.

**Where it fits.** Early exploration for posters, logos, names, hero concepts and art direction, anywhere the first idea is the problem. Less useful for everyday product screens, where familiar patterns help people (the catalogues in `INDEX.md` are better there). Pairs with [Logo Design Skill](logo-design-skill.md), [name the flaw, make one fix](critique-then-fix-posters.md) for refining a wild variant, and [seven poster styles](graphic-design-style-vocabulary.md).

**Using it.** [github.com/mankidev/antialgorithm](https://github.com/mankidev/antialgorithm), MIT, about 1.3k stars. `npx skills add mankidev/antialgorithm`, or in Claude Code `/plugin install antialgorithm --marketplace mankidev/antialgorithm`, or clone it into the skills folder. Then `/antialgorithm design an app icon for my café`. The scripts need Python 3; `check.py` also needs numpy, Pillow and `rsvg-convert` or cairosvg. Even without installing it, the core move is one line in a prompt: "Name the most obvious answer first, then don't do it, and say why the alternative suits this project."

## Seen

- [antialgorithm](https://github.com/mankidev/antialgorithm), shown in @nuhushaik (Nuhu Shaik)'s reel "Comment DESIGN and I’ll send you a free guide" (2026-12-01, around 0:08): https://www.instagram.com/p/DgZBT-vR2WE/
