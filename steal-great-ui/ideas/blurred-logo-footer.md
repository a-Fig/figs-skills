---
title: Huge logo half hidden behind a blurring footer
area: Footers
tags: [footer, logo, blur, dark]
added: 2026-12-09
---

# Huge logo half hidden behind a blurring footer

A giant white logo mark sits behind the top edge of a black footer, and the footer blurs the part of the logo it covers, so it looks like it's sinking into fog.

![frames](../media/blurred-logo-footer-1.jpg)

**What it is.** Black page, "Create Bold. Deliver Better." with two small buttons, and below it the studio's angular V mark at a very large size. The footer (social links row, four link columns) overlaps the bottom half of the logo with a translucent black fill and a backdrop blur, so the top half is sharp and the bottom half dissolves into a soft glow behind the links.

**Why it works.** It's the brand mark used as scenery rather than a badge, and the blur gives depth on an all-black page without any colour. It's cheap to build and stays still, so it doesn't fight the links.

**Where it fits.** Dark studio and agency sites, product sites with a bold geometric mark. Needs a logo with simple, strong shapes; a wordmark in thin type will just look smudged.

**Building it.** Logo as an inline SVG positioned so the footer overlaps it; footer `background: rgb(0 0 0 / 0.6); backdrop-filter: blur(30px)`. A `mask-image` linear gradient on the footer's top edge softens the line where the blur starts.

## Seen

- [Visuvate](https://visuvate.com/), shown in @kopp (Kopp, web designer)'s reel "7 footers that don't feel like AI slop" (2026-12-08, around 0:39): https://www.instagram.com/p/DgtEFA2ItQ-/
