---
title: Fly through the page in 3D
area: Scroll and storytelling
tags: [scroll, 3d, camera]
added: 2026-12-06
---

# Fly through the page in 3D

The whole page is laid out as a 3D runway; scrolling flies you along it, section by colored section.

![frames](../media/3d-page-flythrough-1.jpg)

**What it is.** The page tilts back into perspective like a long road. Each section is a colored band with its content on it; scrolling moves the camera down the road. Shopify Editions did it with the HTML-in-Canvas API, so the content is real HTML.

**Why it works.** Turns a long changelog into a journey and makes its length feel like a feature.

**Where it fits.** Long release notes, product launches, year-in-review pages.

**Building it.** HTML-in-Canvas (Chrome) or CSS 3D transforms on the page wrapper; keep a flat fallback.

## Seen

- [Shopify Editions](https://www.shopify.com/editions/winter2026) (may be a later edition; see Codrops on Spring '26), shown in @pierredelcourr (Pierre)'s reel "10 website effects that don't feel like AI slop" (video inspo @niki.aroca) (2026-12-06, around 0:24): https://www.instagram.com/reel/DgnR4v4IO-t/
