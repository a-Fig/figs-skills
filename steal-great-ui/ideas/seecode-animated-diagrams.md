---
title: SeeCode, diagrams that animate and export
area: Tools and libraries
tags: [diagram, architecture, svg, animation, export, skill]
added: 2026-12-09
---

# SeeCode, diagrams that animate and export

Ask the agent for a diagram ("how checkout works") and get a clean, editorial diagram that builds itself, traces its flows, and exports to SVG, PNG, GIF or MP4.

![frames](../media/seecode-animated-diagrams-1.jpg)

**What it is.** A free skill that turns a short JSON spec into one HTML file: an architecture diagram, sequence, flowchart, chart or an isometric "anatomy of a burger" stack (45 types). Each animates its own way: systems trace data along their connections, sequences play message by message, charts grow. A toolbar along the top has Path, Lens and Map modes, a dark-mode switch and an Export menu. Hover a box to trace what connects to it; click for a focus panel. The light theme is serif titles on cream paper with thin grey lines, which is most of why it doesn't look like a default Mermaid chart.

**Why it works.** Diagrams are where AI-built docs look most generic. This one has a real typographic style and motion that means something (the request actually travels the path), and the export menu means the same diagram goes into slides, a README or a reel without a redraw.

**Where it fits.** Docs, READMEs, engineering blog posts, "how it works" sections, pitch decks. For a drawn, physical version of a system, use [isometric explainer figures](isometric-explainer-figures.md); for a video, [ManimGX](manimgx.md).

**Using it.** [github.com/Aryanutkarsh/SeeCode](https://github.com/Aryanutkarsh/SeeCode), MIT, zero dependencies. In Claude Code: `/plugin marketplace add Aryanutkarsh/seecode` then `/plugin install seecode@seecode`; elsewhere `npx skills add Aryanutkarsh/seecode -g`. Then ask in plain language, and keep going ("highlight the payment path", "make it dark", "export it for my slides"). Charts read their numbers from a CSV or JSON file, so the data never passes through the model.

## Seen

- [SeeCode](https://github.com/Aryanutkarsh/SeeCode), shown in @artem.novitckii (artem novitckii)'s reel "Comment “ANIMATE” and I’ll send you all 7 skills + the install steps for each" (2026-12-08, around 0:40): https://www.instagram.com/p/DgswaiZB3As/
