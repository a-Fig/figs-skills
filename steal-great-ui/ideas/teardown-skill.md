---
title: Teardown, machines you can take apart
area: Tools and libraries
tags: [3d, three.js, simulator, exploded-view, skill, video]
added: 2026-12-09
---

# Teardown, machines you can take apart

A free Claude Code skill that turns "how does a mechanical watch work?" into a 3D machine running in the browser, which you can pull apart in mid-air while panels around it read out its numbers.

![frames](../media/teardown-skill-1.jpg)

**What it is.** One offline HTML page with the machine running in the middle: in the reel, a robotic bee ("Mellis HB-7"), scorpion ("Telson SC-8") and octopus ("Pelagos OC-8"), white with orange joints on a warm off-white page. Around it sit instrument panels (gauges, bar meters, a status line like "TEARDOWN", "REASSEMBLY", "HOLDING") that read the machine's real state. A button opens the part doing the work, the parts fly apart and back together, and when nobody touches it the page tours itself. It can also record a 60 fps MP4 of the tour, with procedural sound.

**Why it works.** It's the [exploded view](exploded-view.md) made into an instrument: the HUD panels make a toy feel engineered, and the self-running tour means the page is never still. The look (off-white, one orange accent, thin technical type) is restrained enough to sit on a serious product page, which is rare for 3D demos.

**Where it fits.** "How it works" sections for hardware, robotics or any product with moving parts; explainer pages; launch videos. Pairs with [isometric explainer figures](isometric-explainer-figures.md) when a flat, drawn version is enough, and [Machine Skill](machine-skill.md) when it has to be photoreal and physically right.

**Using it.** [github.com/elvarofficial/teardown](https://github.com/elvarofficial/teardown), MIT, about 4.9k stars. Install with `npx skills add elvarofficial/teardown -g -a claude-code`, then `npm install && npx playwright install chromium` once in the installed folder (Node 20+, ffmpeg for video, Python 3 for sound). Ask in plain words ("Build me a simulator of a 4-stroke motorcycle engine I can take apart"), or build one of the three examples first (`node sims/build.mjs v8-live`, `cessna-live`, `strandbeest-live`). It's built on [whaleyxbt/claude-motion](https://github.com/whaleyxbt/claude-motion) (MIT), which supplies the runtime, frame capture and review rules.

## Seen

- [Teardown](https://github.com/elvarofficial/teardown), shown in @artem.novitckii (artem novitckii)'s reel "Comment “ANIMATE” and I’ll send you all 7 skills + the install steps for each" (2026-12-08, around 0:06): https://www.instagram.com/p/DgswaiZB3As/
