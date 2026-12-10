---
title: A portfolio that would get a callback
area: Portfolios
tags: [portfolio, case-study, layout, copy, critique]
added: 2026-12-09
---

# A portfolio that would get a callback

Two hiring designers review Mayank Kinger's portfolio live and say they'd call him. What earns it: the work is the first thing you see, the work is split into three tabs by discipline, and the case studies open on something you can play.

![the home page: work first, name and short intro to the left](../media/portfolio-callback-review-1.jpg)
![case studies with a live preview, and the three discipline tabs](../media/portfolio-callback-review-2.jpg)

**What it is.** A dark, quiet site. On the left: the name in a tall condensed type with an orange full stop, a one-sentence intro with the key words in bold, "About me" and "Get in touch" buttons, and a small list of social links. On the right, filling most of the screen: a tight collage of project images (a dashboard on a monitor, a phone app, brand guidelines, a type specimen). Above the collage, three tabs: **Visual Craft**, **Product Strategy**, **Design Engineering**, each showing a different set of projects. A subtle noise texture sits over the dark background. The case studies shown open on a "Live preview" of the real thing (an F1 race game with "Play Demo", a mascot studio with "Open Studio", a design system), followed by the write-up with numbers ("cutting second-opinion turnaround by ~45%", "450 dealerships").

**Why it works.** The reviewers' points, concretely:
- **Lead with the work.** No hero slogan, no "hi I'm"; the projects are the first screen. Their standing advice, and he did it.
- **Tabs that say how you think.** Sorting work by discipline instead of by client tells a recruiter what kind of designer this is, and they had never seen a tab dedicated to product strategy.
- **Craft in small places**: the tilting [social link previews](social-link-hover-preview.md) and the soft noise ("it is noise, but it's soft").
- **One miss:** the intro sentence is buzzwords ("turning fragmented tools into cohesive, scalable product experiences through strategy, craft, and code"). "Reduce words." A commenter also flagged it as sounding AI-written. A plain sentence about what you actually do beats it.
- They said it didn't "smell AI" at all, which is the bar this library cares about.

**Where it fits.** Any portfolio or personal site, and more widely any page whose job is to show work: agency sites, studio pages, a product's showcase. Contrast with [zero-gravity portfolio](zero-gravity-portfolio.md) and [a world you drive around](drivable-world.md), which lead with a concept rather than the work; this one shows how far plain structure plus a few details goes. One commenter's warning: for non-designers, the dense collage and motion can be overwhelming.

**Building it.** Two-column layout: a narrow fixed text column and a masonry or CSS grid of project images. Tabs as a filter over one project list, with a crossfade. A grain overlay: a small tiling noise PNG (or an SVG `feTurbulence`) at 3–6% opacity with `mix-blend-mode: overlay`, fixed over the page with `pointer-events: none`. For case studies, put the live demo or prototype (an iframe or video) first and the text after, and give every project a number for its result.

## Seen

- [Mayank Kinger](https://www.kingermayank.com/), reviewed in @itsdesignertom (Tommy Geoco)'s reel "You asked us to review your portfolios, so we dig into a couple each live stream" (2026-11-10, around 0:00, tabs around 0:41): https://www.instagram.com/p/DfkaW_qSQi-/
