---
title: vgpu, WebGPU for agents
area: Tools and libraries
tags: [webgpu, shaders, 3d, agents, mcp]
added: 2026-12-06
---

# vgpu, WebGPU for agents

A WebGPU library from Vercel built for AI agents to use: connect it to Claude and ask for a visual, and it builds it (the reel's example is a glass prism splitting light into a rainbow).

![frames](../media/vgpu-1.jpg)

**What it is.** A modular, cross-runtime WebGPU library for shaders, 3D scenes, GPU tensors, neural networks and math visualisation. It ships an MCP server and a CLI (`npx vgpu`) with docs, searchable examples, validation and runtime diagnostics, so an agent can look things up and check its own work.

**Why it matters.** GPU visuals are where agents usually guess badly. A library designed to be driven by an agent, with examples to search and a validator to check against, makes shader and 3D work something we can actually do well instead of producing a blank canvas.

**Where it fits.** Whenever an idea in this file needs a custom shader or a GPU effect (prisms, glass, light, particles, black holes) and there's no off-the-shelf component for it.

**Using it.** [vgpu.sh](https://vgpu.sh) ([repo](https://github.com/vercel-labs/vgpu)). It has a public MCP server for its docs and examples (setup is on the site), and `npx vgpu mcp --project-from-cwd` runs a local one that matches the installed version. Its [llms.txt](https://vgpu.sh/llms.txt) is the quickest way in. WebGPU isn't in every browser yet, so plan a fallback.

## Seen

- [vgpu](https://vgpu.sh), shown in @charles.unemployed (Charles Liu)'s reel "10/10 niche GH libraries to unslop your AI designs (part 3)" (2026-11-21, around 0:24): https://www.instagram.com/reel/DgAxaTNR1QZ/
