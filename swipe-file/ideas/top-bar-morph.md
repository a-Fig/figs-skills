---
title: Top bar grows into the menu
area: Navigation
tags: [motion, menu, header]
added: 2026-12-06
---

# Top bar grows into the menu

The header bar itself grows down into the menu with a small bounce.

![frames](../media/top-bar-morph-1.jpg)

**What it is.** The nav stays pinned at the top as a compact bar. Opening it doesn't open a separate overlay: the bar grows downward into a card holding the links and a featured image, with a little overshoot at the end.

**Why it works.** The bounce gives it weight and makes it feel handmade. Growing from the bar the user just clicked keeps cause and effect obvious.

**Where it fits.** Most marketing sites. A safe, cheap upgrade over the standard burger list.

**Building it.** Animate height/clip-path of the header container with a spring (overshoot ~5%).

## Seen

- [Memo ("Say hello to Memo")](https://www.sunday.ai/) (Sunday Robotics, maker of Memo), shown in @kopp (Kopp, web designer)'s reel "10 navigations that don't feel like AI slop" (2026-12-02, around 0:13): https://www.instagram.com/reel/DgbTe9aIbU8/
