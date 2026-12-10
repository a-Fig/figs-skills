---
title: Anima, science figures with a source on every number
area: Tools and libraries
tags: [science, biology, isometric, citations, interactive, skill]
added: 2026-12-09
---

# Anima, science figures with a source on every number

An interactive figure of what happens inside a neuron when dopamine signalling changes, where numbered pins on the drawing match a "Sources" list underneath (Rice & Cragg 2008, Missale et al. 1998...).

![frames](../media/anima-biology-figures-1.jpg)

**What it is.** A free Claude Code skill that turns a biology question into one standalone page: real structures (receptors, vesicles, skeletal formulas) drawn as fine line art in dark and light themes, a toggle that changes the mechanism ("block D2 and its brake on cAMP is lost"), a readout from a small model, and orange numbered markers that pop onto the figure one by one as their citations appear in the list below. It separates what's established from one leading model, and rodent work from human work.

**Why it works.** Most science graphics are either static or confident animations with no sources. Pinning a citation to each claim, visibly, is what makes it trustworthy, and the numbered markers turn the references into part of the design instead of a footnote. The toggles change the mechanism, not the decoration.

**Where it fits.** Health, biotech and science-communication pages, education, and any product page that makes factual claims. The citation-pin pattern transfers anywhere: a pricing claim, a benchmark, a stat in a hero. Related: [isometric explainer figures](isometric-explainer-figures.md) and [SeeCode](seecode-animated-diagrams.md).

**Using it.** [github.com/Garinmckayl/anima](https://github.com/Garinmckayl/anima), MIT, zero runtime dependencies (Chrome only for its capture and check scripts). Live figures at [anilogy.gg](https://anilogy.gg). Install with `npx skills add Garinmckayl/anima -g -a claude-code` (Node 20.10+), then e.g. `/anima show D1 and D2 receptor signalling in a striatal neuron, with the G-protein cycle and a receptor-antagonist toggle`. It's educational only: drug figures show mechanism, never doses.

## Seen

- [Anima](https://github.com/Garinmckayl/anima), shown in @artem.novitckii (artem novitckii)'s reel "Comment “ANIMATE” and I’ll send you all 7 skills + the install steps for each" (2026-12-08, around 0:48, the creator's favourite): https://www.instagram.com/p/DgswaiZB3As/
