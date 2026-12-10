---
title: Footer that comes out from under the product, in its color
area: Footers
tags: [footer, parallax, color, scroll]
added: 2026-12-09
---

# Footer that comes out from under the product, in its color

A lorry with a bright lime AUAR container drives across the last section, and the footer slides out from under it with a slight parallax, in exactly the same lime.

![frames](../media/parallax-footer-reveal-1.jpg)

**What it is.** The closing CTA ("Ready to remove risk and cost?") is a photo of a truck carrying a lime-green branded container. Below it, the footer is a solid lime block (tagline "Our robots build your homes", link columns, socials) that moves at a slightly different speed from the photo as you scroll, so it seems to come out from underneath the truck.

**Why it works.** The colour match ties the footer to the product: the container's lime becomes the page's last surface, so the brand colour lands as a big flat field at the end. The parallax is small, which keeps it from feeling like an effect.

**Where it fits.** Any brand with one signature colour that appears in its photography: products, vehicles, packaging. Pick the footer colour from the photo itself.

**Building it.** Classic reveal: footer `position: sticky; bottom: 0; z-index: -1` under a main column with a solid background, so the main content scrolls off it; or translate the footer from `-20%` to `0` with ScrollTrigger. Sample the exact hex from the image.

## Seen

- [AUAR](https://auar.io/), shown in @kopp (Kopp, web designer)'s reel "7 footers that don't feel like AI slop" (2026-12-08, around 0:32): https://www.instagram.com/p/DgtEFA2ItQ-/
