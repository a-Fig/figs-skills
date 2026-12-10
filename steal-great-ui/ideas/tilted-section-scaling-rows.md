---
title: Section slides in at an angle, rows scale into place
area: Lists and services
tags: [list, scroll, section-transition, cursor]
added: 2026-12-09
---

# Section slides in at an angle, rows scale into place

A white list section comes up over a pink hero at a tilt, straightens out, and its rows grow into place while the small photos in them react to the cursor.

![frames](../media/tilted-section-scaling-rows-1.jpg)

**What it is.** The hero ("Quest accepted. Clock's running.") stays put while the next section, a light sheet with a serif headline, slides up over it rotated a few degrees and settles level. Inside, each row ("A chance / To end up at someone's table", a small photo in the middle, a line of copy on the right) scales up from slightly smaller and lighter, staggered, as you scroll. Moving the mouse nudges the photos.

**Why it works.** The tilted entrance makes the section feel like a card being dealt onto the table, so the hand-off between hero and content is the memorable moment. The rows themselves stay sparse and editorial; the motion carries the energy so the layout doesn't have to.

**Where it fits.** App landing pages and waitlists, story-driven lists ("what tends to happen when you show up"), any page where one section should feel like a new chapter. See [Hero that shrinks as you scroll](shrinking-hero.md) for a calmer hand-off.

**Building it.** Make the section `position: relative` with a negative top margin so it overlaps the sticky hero, and scrub `rotate(-6deg) translateY(20vh)` to `0` with ScrollTrigger. Rows: `scale(0.9) opacity(0.4)` to `1`, staggered on `view()` timelines. Cursor reaction: a small lerped `translate` on each image from the pointer position.

## Seen

- [Grail](https://grail-app.com/) (an iOS app that turns real-world quests into RPG stats; site by denormalized), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:13): https://www.instagram.com/p/DgdsqAfKSs0/
