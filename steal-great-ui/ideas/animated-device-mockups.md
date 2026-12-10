---
title: Work shown in moving device mockups
area: Portfolios
tags: [mockups, portfolio, motion, showcase, paid-reference]
added: 2026-12-09
---

# Work shown in moving device mockups

Screens presented on devices that turn, float and slide in, like a product launch film: a phone tilting in 3D on a grey stage, a monitor with cards flying out of it, posters and invoices dropped into a moodboard grid.

![frames](../media/animated-device-mockups-1.jpg)

**What it is.** Instead of a flat screenshot, each piece of work sits in a rendered device or print mockup (phone, laptop, monitor, poster, card) that moves along a short animation: a slow turn, a float, a camera push, a reveal. The reel shows Arqe, an editor with a library of these motion templates on a timeline, plus an "Inspo" grid of what people made with it ("Made in Studio").

**Why it works.** It's the presentation the user has reacted to before (the [exploded view](exploded-view.md) phone was one of their starred mockups): polished, product-like, cinematic. Motion makes a static UI feel shipped and real. The risk is the same as any template: everyone's phone turns the same way, so vary the camera move and keep it slow.

**Where it fits.** Portfolios and case studies, launch pages, app store and social videos, "how it looks" sections. Pairs with [product flips between sections](product-flip.md) and [exploded view](exploded-view.md).

**Using it.** The tool in the reel, [Arqe](https://arqe.ai), is **not free to use**: the free Demo plan has the full editor but exports and stock downloads need All Access (listed from $29/month, billed yearly) and free output is watermarked. It has a built-in MCP server so Claude can build and edit in it, but only in the Mac app on Apple silicon. So keep it as a reference. To build the effect ourselves: put the screenshot or a live iframe on a device model in [React Three Fiber](react-three-fiber.md) (drei has device-style helpers and `Html` for screens on a 3D plane) and animate the camera, or for a lighter version use CSS 3D transforms (`perspective`, `rotateY`) on a framed screenshot with a soft shadow.

## Seen

- [Arqe](https://arqe.ai), shown in @ellydoesdesign (Elly)'s reel "Gonna only use Christmas songs in all my videos for the rest of 2026 :)" (2026-12-08, around 0:18): https://www.instagram.com/p/DgqszTNOySb/
