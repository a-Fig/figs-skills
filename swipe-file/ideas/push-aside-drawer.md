---
title: Drawer that pushes the site aside
area: Navigation
tags: [motion, menu, spatial]
added: 2026-12-06
---

# Drawer that pushes the site aside

The menu slides in from the right and pushes the whole website over, as if it had been underneath all along.

![frames](../media/push-aside-drawer-1.jpg)

**What it is.** Rather than an overlay on top of the page, the page itself slides left and the menu is revealed in the space it left.

**Why it works.** It changes the mental model: the site is a sheet lying on top of the menu. Spatial, calm, and it keeps the page visible so you don't lose your place.

**Where it fits.** Content-heavy sites, editorial, anything where the user should feel they can come straight back.

**Building it.** Translate the page wrapper, not the menu; menu sits fixed beneath (z-index below the page).

## Seen

- site with dark map imagery ("...vasions move fast") (URL not found yet), shown in @kopp (Kopp, web designer)'s reel "10 navigations that don't feel like AI slop" (2026-12-02, around 0:24): https://www.instagram.com/reel/DgbTe9aIbU8/
