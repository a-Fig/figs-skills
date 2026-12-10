---
title: Logo Design Skill, three options then a brand kit
area: Tools and libraries
tags: [logo, brand, svg, identity, favicon, skill]
added: 2026-12-09
---

# Logo Design Skill, three options then a brand kit

Ask plain Claude for a logo and you get one design and no options. This skill checks its ideas against 1,400 real logos, tests them at 16 px, shows three concepts, and only then builds the full kit.

![frames](../media/logo-design-skill-1.jpg)
![frames](../media/logo-design-skill-2.jpg)

**What it is.** A free skill that runs logo design like an identity studio would: a brief, research into the category's conventions in a library of 1,400+ classified real logos (to avoid look-alikes, never to copy), 8 to 12 one-line concepts, three built in SVG, then tests (a 16 px pixel test, one-colour, reversed, squint, mirror, and a "competitor shelf" test). It stops at a checkpoint with the three concepts side by side in greyscale at true 64/32/16 px, with a recommendation. Once you pick one, it builds the kit: colour and one-colour lockups, app icons at 512/180/48 px, favicons and a web manifest, mockup boards, and a guidelines page (the logo, clear space, minimum size, colour, don'ts). In the reel the kit counts up from 0 to 43 files.

**Why it works.** It stops the model from shipping its first, most average idea, which is the core problem with AI logos. The checkpoint (three options, then stop) is the important design: the kit is most of the work and only makes sense once you've chosen. Its examples ban each category's clichés out loud ("SaaS: no chat bubbles, charts or padlocks").

**Where it fits.** Any new product, side project or client site that needs a mark; redesigning a weak logo; making a favicon and app icon set that actually reads at small sizes. Pair the concept step with [antialgorithm](antialgorithm-skill.md) if the three options still feel safe, and with [liquid chrome logo](liquid-chrome-logo.md) or [inflatable logo](inflatable-logo.md) for a hero treatment of the finished mark.

**Using it.** [github.com/kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill), about 9k stars, site [designway.md/logo](https://designway.md/logo). Skill text, scripts and data are MIT; the reference logo SVGs are other companies' trademarks, included for study only. In Claude Code: `/plugin marketplace add kaankiziltug/logo-design-skill` then `/plugin install logo-design@logo-design-skill`. Its tools are plain Python with no dependencies, and it works best with a model that can see images, because it renders and checks its own drafts.

## Seen

- [Logo Design Skill](https://github.com/kaankiziltug/logo-design-skill), shown in @alextsoi_ai (Alex Tsoi | AI with Alex)'s reel "comment \"LOGO\" for the link to the skill" (2026-12-08, around 0:14): https://www.instagram.com/p/DgsgDJgAc28/
