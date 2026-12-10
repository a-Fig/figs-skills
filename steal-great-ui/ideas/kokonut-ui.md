---
title: Kokonut UI, cards and buttons with a twist
area: Tools and libraries
tags: [react, shadcn, components, cards, ai-chat, free, mcp]
added: 2026-12-09
---

# Kokonut UI, cards and buttons with a twist

Open-source React components with small physical metaphors: a "Cancel Pro plan" button you tear off like a ticket stub, an event ticket card with a QR code, a desk lamp you switch on by pulling its cord.

![frames](../media/kokonut-ui-1.jpg)

**What it is.** About 100 free components for AI chat and the app around it (AI composer, backgrounds, cards, navigation, inputs, media, feedback, text, buttons), built on React, Tailwind, Motion and shadcn/ui. The tear-off is the standout in the reel: a coupon row ("Redeem coupon, tear off to use 20% off") and a red "Cancel Pro plan, tear off to end your plan" row each have a perforated stub on the right; drag the stub away and it falls off, and the row turns into "Plan cancelled".

**Why it matters.** The tear-off is a real idea, not just a style: a destructive or one-time action gets a deliberate physical gesture instead of a confirm dialog, and the gesture explains itself. The rest is a good free shelf of cards and AI-chat parts an agent can install directly.

**Where it fits.** Coupons, one-time codes, cancellations, tickets and passes, AI chat screens. The tear-off pairs with [holographic foil card](holographic-foil-card.md) for discount and gift moments. Don't use a tear gesture for anything people do often.

**Using it.** [kokonutui.com](https://kokonutui.com), by Dorian Baffier. The free catalogue is MIT-licensed; install with the shadcn CLI, e.g. `npx shadcn@latest add @kokonutui/ai-composer`, or through its MCP server. Pro is a one-time payment ($159 list, often discounted) for 150+ components and six site templates; nothing in this note needs it. The reel's caption calls it "Coconut UI".

## Seen

- [Kokonut UI](https://kokonutui.com), shown in @bendoescareer's reel "Five websites every vibe coder should know :)" (2026-11-25, around 0:16): https://www.instagram.com/p/DgKmsp3xCkv/
