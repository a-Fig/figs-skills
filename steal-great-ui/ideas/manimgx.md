---
title: ManimGX, animated videos from a sentence
area: Tools and libraries
tags: [video, animation, 3d, math, agents]
added: 2026-12-06
---

# ManimGX, animated videos from a sentence

An animation engine built for AI agents: describe a video in plain English and the agent writes and renders it, from 3Blue1Brown-style math to cinematic 3D scenes.

![frames from the launch film](../media/manimgx-1.jpg)

**What it is.** Manim, the open-source engine that grew out of 3Blue1Brown's math videos, rebuilt for agents. Scenes are Python using Manim Community Edition's API, typed so mistakes are caught before a render, on a Rust core that draws on the GPU and encodes MP4 with sound. An `inspect` command prints a scene's timeline, flags layout problems (text over text) and writes a storyboard, so an agent can check its own work. It also runs in the browser through WebGPU. Its benchmark: about 90× faster than Manim CE.

**Why it matters.** Motion pieces usually mean a timeline app and dozens of clicks; the reel counts 33 for one bouncing ball. Here one sentence ("make a yellow ball drop and bounce across the screen in three seconds, each bounce a quarter as high, with a fading half-second trail") does the same job. The launch film is the proof. It's three minutes, dark and cinematic: a phone of their viral videos, a rewind to a 1984 Macintosh, an After Effects timeline dissolving into code, a sticky note titled "THE JOB" ticking off the brief. Every shot is made with the engine, and it's built as a story (proof, the question everyone asked, a rewind through history, the reveal) rather than a feature list.

**Where it fits.** Explainer and launch videos, product demos, animated diagrams for docs or a README, social clips, and math or data explainers. It can also render looping hero video for a site when real-time WebGL is too heavy.

**Using it.** Free and open source (MIT): [repo](https://github.com/academa-labs/manimgx), [docs and gallery](https://manimgx.academa.ai). To start, tell Claude Code: "Follow https://manimgx.academa.ai/llms.txt to make me a video about …". Those instructions install it with `uv tool install --python 3.14 manimgx` (it needs Python 3.13 or 3.14, and is not the `manim` package) and walk the agent through the rest. It draws with Direct3D 12 on Windows, so it should run on this laptop.

## Seen

- [ManimGX](https://github.com/academa-labs/manimgx), launched in @academaai (Academa)'s reel "How these videos are made: manimgx" (2026-10-08, around 2:45 for the setup line): https://www.instagram.com/reel/DeQI6XYkS6r/
