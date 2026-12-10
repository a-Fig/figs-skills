---
title: Collapsed service rows that open on hover
area: Lists and services
tags: [list, services, hover, accordion]
added: 2026-12-09
---

# Collapsed service rows that open on hover

"What we do" shows three slim rows, each with a thin image strip; hovering one opens it into a full panel with a bigger photo and a paragraph, and the others shrink back.

![frames](../media/hover-accordion-service-rows-1.jpg)

**What it is.** Each service is a row with a cropped image on the left, a serif title and a number on the right. At rest the rows are short and the images are letterboxed. Hover (or move down) and the active row grows taller: the image opens up to show the whole photo and a description fades in under the title. Only one row is open at a time, on soft beige panels.

**Why it works.** It's an accordion without the chevrons and clicks: the section stays compact, and the reader opens what they're curious about just by moving. The image doing the expanding makes the motion feel like a reveal, not a UI control.

**Where it fits.** Studios with three to five services, feature lists, plans. Needs a click or in-view fallback for touch and keyboard (make each row a focusable button that opens on focus too).

**Building it.** CSS grid rows with `grid-template-rows: 0fr` to `1fr` for the hidden copy, and the image height animated with the same transition; `:hover, :focus-within` selects the open row. Use `:has()` on the list to shrink the siblings.

## Seen

- [Estrela Studio](https://estrela.studio/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 1:00): https://www.instagram.com/p/DgdsqAfKSs0/
