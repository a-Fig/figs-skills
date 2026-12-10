---
title: Staggered rows with oversized numbers
area: Lists and services
tags: [list, services, scroll, typography]
added: 2026-12-09
---

# Staggered rows with oversized numbers

Huge blue "01, 02, 03" sit in grey blocks that step across the page like a staircase, and each block stretches sideways as you scroll.

![frames](../media/staggered-number-rows-1.jpg)

**What it is.** A short offering list (here, Vooban's generative AI services: training, workshop, proof of concept). Each item is a grey panel with a giant thin numeral in brand blue on the left and the description in small text on the right. The panels are indented a bit more each time, so the list steps diagonally. On scroll the panels widen horizontally into place.

**Why it works.** The numbers do all the design work: one colour, one oversized size, everything else small and grey. The stagger turns a stack of equal rows into a shape with a direction, which also hints "step 1, then 2, then 3".

**Where it fits.** Short sequential offers, packages, process steps, pricing tiers. Works on very plain corporate sites because it needs no imagery.

**Building it.** Grid rows with `margin-left: calc(var(--i) * 4vw)`; numerals at ~12rem in a light weight of the body font. Scrub each panel's `clip-path: inset(0 100% 0 0)` (or `scaleX` from the left) to full width with a `view()` timeline.

## Seen

- [Vooban](https://vooban.com/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:21): https://www.instagram.com/p/DgdsqAfKSs0/
