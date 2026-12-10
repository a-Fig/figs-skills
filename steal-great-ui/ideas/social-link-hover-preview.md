---
title: Social links that preview where they go
area: Buttons and hover
tags: [hover, links, preview, tilt, portfolio, footer]
added: 2026-12-09
---

# Social links that preview where they go

A plain list of links (X/Twitter, LinkedIn, Substack, Github, Resume); hover one and a small, slightly tilted screenshot of that page fades in above it: the X profile, the LinkedIn page, the résumé.

![frames](../media/social-link-hover-preview-1.jpg)
![frames](../media/social-link-hover-preview-2.jpg)

**What it is.** On Mayank Kinger's portfolio, the social links sit in a quiet column under the intro, small sans text with a ↗ arrow. On hover, a card about 250 px wide appears above the list: a real screenshot of the destination with rounded corners and a soft shadow. It fades in from dim and sits at a slight angle, and the angle shifts as the pointer moves (the exact easing is a guess from the frames). Moving down the list swaps the card (profile, then résumé page).

**Why it works.** It answers "what will I get if I click?" before you leave, and it shows a bit of personality where most portfolios put a row of icons. The two reviewers split on it, which is useful to know: one said "in what world do I care about the mini-map of each social?", the other liked it "because it tilts", and it's the detail commenters mentioned most. The tilt is what saves it from being a gimmick: it feels like a card you picked up.

**Where it fits.** Portfolios, personal sites, about pages and footers, and any list of outbound links (press mentions, case-study links, docs references). Keep it to a few links; on touch screens there's no hover, so the plain list has to stand alone. See the [portfolio it came from](portfolio-callback-review.md).

**Building it.** Store a screenshot per link (static images, refreshed now and then, not live iframes). One absolutely positioned card follows the hovered link: on `pointerenter` swap its image and animate `opacity` 0→1 and `scale` 0.9→1 with a small `rotate` (−3° to 3°); on `pointermove` map the pointer's x across the link to `rotateY`/`rotate` a few degrees with a spring (Motion's `useSpring`, or a lerp in `requestAnimationFrame`). `pointer-events: none` on the card, and skip it under `(hover: none)` and `prefers-reduced-motion`.

## Seen

- [Mayank Kinger](https://www.kingermayank.com/), shown in @itsdesignertom (Tommy Geoco)'s reel "You asked us to review your portfolios, so we dig into a couple each live stream" (2026-11-10, around 0:08): https://www.instagram.com/p/DfkaW_qSQi-/
