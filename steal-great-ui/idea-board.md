---
name: idea-board
description: >
  Part of steal-great-ui. Before building a design, gather pictures of the ideas you're thinking
  of adapting (from this swipe file, the catalogues, live sites, the web), put them on one board
  for the user, and let them pick. Use it at the "show the user directions" step of the main
  skill, or whenever you're about to choose a look on the user's behalf.
---

# Idea board

Describing a design in words loses most of it. "A footer that slides over a shrinking photo as
frosted glass" is hard to judge; a strip of four frames is judged in a second. And the user's
eye is better evidence than yours: in the afig.dev redesign lab they starred six of fourteen
mockups and said Claude's own ranking showed "bad taste" (it's in `taste.md`). So before you
commit to a direction, show them pictures of what you'd steal and let them choose.

## Gathering

Look wide, then cut down to the handful that could really work for this project.

- **This swipe file.** Every note has frame strips in `media/`. They're the user's own picks, so
  they start ahead.
- **The catalogues** (Astryx, Mobbin, Refero, Page Flows; see "Tools and libraries" in
  `INDEX.md`) for everyday product screens and flows.
- **Live sites.** Open them and screenshot the moment that matters, mid-motion if motion is the
  point. A site the user named comes first.
- **The web** for anything else: studio portfolios, Awwwards, Dribbble, image search.

Keep where each picture came from. The board credits it, and the note or site is what you'll
build from later.

## The board

One page the user can open and scan: a local HTML file works well (on this machine, no
claude.ai artifacts). For each picture, one line on what you'd take from it and where it would
go in this project ("this hover, on our pricing cards"). Group by part of the page, keep it to
roughly six to twelve, and say which you'd lean towards without hiding the rest.

Two moves are worth offering on the board, from Kopp, a web designer who builds this way:

- **Variations of one.** When a single reference is close, show several takes on it (calmer,
  bolder, in our colours) instead of committing to the first.
- **Combine two or three.** Pair references into one direction: "this site's footer motion with
  that one's layout". New things mostly come from collisions like that.

Then ask which ones they like, and build from their picks. Whatever they choose or reject,
and why, goes in `taste.md`; over time that file makes the next board better.
