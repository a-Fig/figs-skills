---
title: Frosted glass footer over a shrinking CTA
area: Footers
tags: [footer, scroll, blur, glass]
added: 2026-12-09
---

# Frosted glass footer over a shrinking CTA

The last section is a full-screen landscape with "The first Portuguese coffee"; as you scroll it shrinks back, and the footer slides up over it as a sheet of frosted glass, so the photo stays visible, blurred, behind the links.

![frames](../media/frosted-glass-footer-1.jpg)

**What it is.** A closing CTA section (aerial shot of the Azores coast, headline, one button) that scales down a little as you reach the end of the page. The footer then rises over it: a translucent dark panel with a heavy backdrop blur, holding the logo, link columns, contacts and socials. The CTA headline is still faintly readable through the glass.

**Why it works.** The footer doesn't end the page with a hard cut to a grey block; it keeps the last image alive and lets you feel you've slid a pane over it. The blur keeps the links readable without throwing the mood away.

**Where it fits.** Brands with one great closing photo or video: food and drink, travel, hospitality, product launches. Needs a strong image behind; over a flat colour the glass does nothing.

**Building it.** Make the CTA `position: sticky; bottom: 0` (or pin it with ScrollTrigger) and scrub a slight `scale(0.92)` as the footer enters. Footer: `position: relative; z-index: 1; background: rgb(20 25 20 / 0.45); backdrop-filter: blur(24px) saturate(1.2)`. Test the blur's cost on low-end phones and fall back to a solid tint with `@supports not (backdrop-filter: blur())`. See [Hero that shrinks as you scroll](shrinking-hero.md) for the same shrink at the top of a page.

## Seen

- [Delta Cafés, "The First Portuguese Coffee"](https://deltacafes.com/en/the-azores-coffee), shown in @kopp (Kopp, web designer)'s reel "7 footers that don't feel like AI slop" (2026-12-08, around 0:08): https://www.instagram.com/p/DgtEFA2ItQ-/
