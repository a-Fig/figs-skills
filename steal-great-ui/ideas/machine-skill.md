---
title: Machine Skill, photoreal machines on real physics
area: Tools and libraries
tags: [3d, three.js, simulator, physics, cutaway, skill, video]
added: 2026-12-09
---

# Machine Skill, photoreal machines on real physics

A free Claude Code skill: describe a machine in one line and get a photoreal, cut-open 3D model in one HTML file, driven by a real physics solver, plus a film of it to post.

![two gallery machines from the repo: a turbofan cut open and a rocket engine firing](../media/machine-skill-1.jpg)

**What it is.** The agent researches the real machine (dimensions, the physics that make it work) and builds it in three.js: a turbofan on a ground-run stand, a rocket engine on a test stand, a refinery pump. The page layout is editorial: the machine on the left, a big serif title ("Turbofan *ground run*"), one huge computed number ("336 kN") and a single slider (throttle, chamber pressure). Section faces are solid red where it's cut open. Each one has a "break it" button: throw a fan blade, cut the rocket's cooling and watch the throat melt. A record script turns the page into an MP4 with music.

**Why it works.** One number and one control, set big, does what a dashboard of twenty gauges can't: you move the slider and the number answers, and it's computed, not looked up. The serif-plus-cutaway styling makes it look like a museum exhibit rather than a game. The "break it" button is the hook people remember.

**Where it fits.** Hardware and engineering products, technical explainers, training material ("cut open for plant training" is one of its prompts), and hero sections where the product is a machine. For a lighter, stylised version see [Teardown](teardown-skill.md); for the factory floor around the machines, [Factory](factory-skill.md).

**Using it.** [github.com/AirsupHQ/machine-skill](https://github.com/AirsupHQ/machine-skill), MIT, by Air Supply (airsup.ai); live gallery at [airsup.ai/lab/skill](https://airsup.ai/lab/skill). Install with `npx skills add AirsupHQ/machine-skill -g -a claude-code`, then `/machine a mechanical watch movement, the escapement ticking`. No build step; it writes `watch.html`. Film it with `node ~/.claude/skills/machine/scripts/record.mjs watch.html out/watch.mp4`. The reel lists it only as a bonus and doesn't show it; the frames above are from the repo's gallery.

## Seen

- [Machine Skill](https://github.com/AirsupHQ/machine-skill), named as the bonus in @artem.novitckii (artem novitckii)'s reel "Comment “ANIMATE” and I’ll send you all 7 skills + the install steps for each" (2026-12-08, caption only): https://www.instagram.com/p/DgswaiZB3As/
