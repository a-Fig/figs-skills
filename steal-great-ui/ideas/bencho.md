---
title: Bencho, micro-interactions filtered by gesture
area: Tools and libraries
tags: [react, components, micro-interactions, sounds, mcp, copy-prompt]
added: 2026-12-09
---

# Bencho, micro-interactions filtered by gesture

A library of small interactive React blocks and UI sounds that you browse by gesture (Hover, Press, Drag, Slide, Swipe, Type, Select, Loading), tune live, then copy as code or as a prompt for your agent.

![frames](../media/bencho-1.jpg)

**What it is.** Each block is one well-made micro-interaction on a quiet grey canvas: a [dot-matrix file drop zone](dot-matrix-drop-zone.md), a satin cloth you drag and crumple, a stack of photo cards you swipe, a message with emoji reactions that fly into a pill and count up, a dot field that parts around the cursor. The page for a block has a settings panel (fill, stroke, motion style like Magnify, Bounce or Corner), Install / Usage / Code sections, a "How it works" note, and a **Copy prompt** button ("Copied, paste it into your agent") next to the code. It also has a library of UI sounds.

**Why it matters.** Two things transfer. Filtering by interaction verb is a better way to look for a micro-interaction than by component name: you usually know you want "something to drag" before you know what it is. And the copy-prompt button is how a component library should talk to agents: the prompt carries the intent and how it works, not just the code. The blocks themselves are restrained and tactile: one gesture, done well, on a plain canvas.

**Where it fits.** The small moments in an app: uploads, reactions, confirmations, toggles, counters, one-time codes, signatures. Pair with [UI SFX](ui-sfx.md) or its own sounds for feedback.

**Using it.** [bencho.dev](https://bencho.dev) ([repo](https://github.com/cabralorenzo/bencho)). **Free part:** about 41 blocks and 24 sounds in the GitHub repo, MIT-licensed (photos, the Bencho name and goat logo excluded), including emoji-reactions, card-swap, tilt, slide-confirm, one-time-code, signature, rolling-counter, image-compare and more. Add one with `npx shadcn@latest add https://bencho.dev/r/like.json` or copy its folder and import `tokens.css` once. **Paid part:** Pro is €99 a year (or a one-time "Forever" plan) and opens all 180+ blocks and sounds, full source, and the Bencho MCP for Claude Code, Cursor and Codex. The best showcase pieces (the dot-matrix drop zone, the cloth) don't appear in the free repo, so treat those as references to rebuild. As @hugomxnning put it, Bencho keeps its best stuff on the paid plan; one commenter on Pierre's reel was blunter ("paid, free ones are shit"), which undersells the free set but is the honest gist.

## Seen

- [Bencho](https://bencho.dev), shown in @pierredelcourr (Pierre)'s reel "Save these components for your next project." (2026-12-04, around 0:03): https://www.instagram.com/p/Dghu02nIVbv/
- [Bencho](https://bencho.dev) (sounds), shown in @hugomxnning (Hugo Manning)'s reel "Comment SITES and I'll send you the doc with every link" (2026-11-21, around 0:57): https://www.instagram.com/p/Df--4CtAgrf/
