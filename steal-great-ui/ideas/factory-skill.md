---
title: Factory, a miniature production line you can run
area: Tools and libraries
tags: [3d, tilt-shift, simulation, isometric, skill, data]
added: 2026-12-09
---

# Factory, a miniature production line you can run

"A bakery that bakes 10,000 croissants an hour" becomes a tilt-shift model factory on a table, with product moving on the conveyors and the bottleneck outlined in red.

![frames](../media/factory-skill-1.jpg)

**What it is.** A free agent skill that writes the real process route (stations, cycle times, batch sizes, breakdown rates), sizes each station from demand, and builds one HTML file: a toy-like 3D factory seen through a tilt-shift lens (blurred top and bottom, so it reads as a miniature), with trucks, racks and a spiral cooler that move while they work. A side panel shows throughput against target, takt, WIP, lead time, and each station's time split into busy, blocked, starved and down. Click a station to add a machine or slide its cycle time, and watch the queue drain and the bottleneck move.

**Why it works.** The tilt-shift makes heavy industry look cute and small enough to hold, and the numbers are real (a discrete event simulation runs under it), so it's a toy and a tool at once. It's the same trick as [objects in a 3D scene as the buttons](clickable-3d-scene.md): you click the thing itself, not a list.

**Where it fits.** Operations, logistics and manufacturing products; "how we make it" pages for food or hardware brands; any explainer about flow and bottlenecks. The tilt-shift miniature look is worth stealing on its own for any isometric scene, like the [isometric block flyover](isometric-block-flyover.md).

**Using it.** [github.com/AirsupHQ/factory-skill](https://github.com/AirsupHQ/factory-skill), MIT (the LICENSE file says so, though GitHub shows "other"), by Air Supply, the makers of [Machine Skill](machine-skill.md). Gallery: [airsup.ai/lab/factory-skill](https://www.airsup.ai/lab/factory-skill). Install with `npx skills add AirsupHQ/factory-skill -g -a claude-code`, then `/factory a line that makes 2,000 e-bike motors a day`. No API keys and no `npm install`: Node built-ins only, and three.js is bundled.

## Seen

- [Factory](https://github.com/AirsupHQ/factory-skill), shown in @artem.novitckii (artem novitckii)'s reel "Comment “ANIMATE” and I’ll send you all 7 skills + the install steps for each" (2026-12-08, around 0:02 and 0:20): https://www.instagram.com/p/DgswaiZB3As/
