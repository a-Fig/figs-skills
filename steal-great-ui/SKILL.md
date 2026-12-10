---
name: steal-great-ui
description: >
  Get inspired before you design, then steal the best ideas. Holds the user's swipe file (a
  growing git library of UI and design ideas they've spotted in the wild: Instagram reels,
  YouTube, websites, friends' work, kept in this skill's own folder), points at the big
  catalogues of shipped product UI (Astryx, Mobbin, Refero, Page Flows), and sets out the
  method for designing from them instead of from your own head. Use it in two directions. When the user shares something they liked (a link, a reel, a
  screenshot, a description of something they saw) or says "save this", "add this to the
  swipe file" or "remember this design", take it in and file the ideas. Before building or
  redesigning any screen, component, page or user flow (dashboard, landing page, settings,
  onboarding, checkout, chat, hero, nav, form, brand), when the user says a UI looks bad,
  generic or "AI-looking" or wants it "Linear-level" or polished, or when they ask for ideas
  or what's in the swipe file, look through it and the catalogues first.
---

# Steal great UI

## The swipe file

Designers keep swipe files: a stash of things other people made that were good. Not to copy
them, but because fresh ideas mostly come from combining things you've seen, and nobody
remembers what they've seen at the moment they need it. Left alone, a model designs from the
average of everything it has read, which is exactly the look the user is trying to escape:
the centered hero with a headline, a line of text, two buttons and a logo row; the burger
that opens a plain list. This library is the counterweight. It's a record of specific,
surprising things real people chose to make, which the user liked enough to send you.

The library is this skill's own folder, which lives in the `a-Fig/figs-skills` repo. On the
user's machines, the installed skill is a link to a clone of that repo (on this laptop,
`~/figs-skills`, linked from each Claude config's `skills/` folder), so what you add here is
what the next session reads. Pull before you read, and commit and push when you add, so
every machine sees the same library. Keep that clone on `main`: it's the live copy of all
the user's skills, so do other branch work in a worktree.

The user has OK'd standard additions going to `main` without asking: new or updated notes and
media, `INDEX.md`, `sources.md` and `taste.md`. Push them directly, or merge your own PR.
Changes to this file or to how the library is organised still need the user's OK.

## What's in it

`INDEX.md` is the map: every idea in one line, grouped by what it's for. Each idea has a note
in `ideas/` saying what it is, why it works, where it fits and how it's built, with frame
strips in `media/` and every place it was seen. `sources.md` logs each link that came in, so
nothing gets taken in twice. `credits.md` gathers the same credit by creator, site and tool, so
anyone can see whose work this is; update it with each batch. `taste.md` is what we've learned about the user's eye: what they
keep sending, what they react to, what they've said they dislike. Over time that file is
worth more than any single idea, so keep it honest and say what each note is based on.

Read a few notes before you add one; the first batch sets the shape, and it's worth keeping
consistent so the library stays easy to scan.

## Taking things in

Watch it properly. A caption is marketing; the idea is in the frames. On this machine,
`uv run --no-project --with yt-dlp yt-dlp` downloads public Instagram reels and YouTube
videos without logging in, ffmpeg tiles frames into contact sheets you can read as images,
and faster-whisper transcribes the voiceover (the machine notes in CLAUDE.md cover the quirks
of both). For a live site, open it in a browser and use it, because the motion is usually the
point and a screenshot misses it.

One link is usually many ideas: "10 navigations that don't feel like AI slop" became ten
notes, not one. And one idea is often seen many times: the Lando Norris helmet reveal turned
up in two different reels in the first batch. Add the new sighting to the existing note
instead of writing a second one.

The useful part of a note is what transfers. "Cool cursor effect" means nothing in six months.
"The cursor is a lens onto a second layer of the same image, so moving the mouse tells a
story (his face, then his helmet)" is something you can steal for a product page. Write what
it is concretely enough to build, and why it works. Credit the creator and the site, and find
the site's real URL when the video hides it behind "comment X for the links", since the live
site is the best reference there is. When you can't find it, say so in the note.

A format that has kept credit easy to scan: the creator as `@handle (Name)`, with the plain
name and no taglines or emoji, and each reel under one short title in straight double quotes,
the same in `sources.md`, `credits.md` and every `## Seen` line. The on-screen title or the
caption's real hook makes a better title than its "comment X for the links" line. Use it when
it fits; clarity matters more than matching it exactly.

Tools and libraries are the same, with one condition from the user: a tool goes in as
something to build with only if you can find it and it's free to use (check the license and
pricing). Otherwise file the idea on its own, and keep the tool only as a reference to
reverse-engineer.

Not everything will be a web effect. A friend's poster, a restaurant menu, the way an app
words its errors: if the user thought it was worth sending, it's worth filing. Add areas to
the index when something doesn't fit, rather than forcing it into one that almost does.

A big batch of links goes faster with subagents, and the user is happy for you to use them.
What has worked: download and transcribe everything yourself in one run (one whisper process,
not one per reel), group the reels by theme, give each group to a helper that drafts notes
and frames, and keep `INDEX.md`, `sources.md`, `taste.md` and any shared note for yourself
so two helpers never edit the same file.

When you're done, tell the user briefly what you filed and anything you weren't sure of.

## Using it

What you design from your own head comes out generic. The best ideas already exist, in things
the user sent you and in real products that thousands of designers iterated on, so go find
them before you build. The bar is Linear, Stripe, Vercel and Adobe. Spend real effort on
this step; it's the important part, not a formality.

1. **Name the pattern.** What is this, really? A settings page, a filterable table,
   onboarding, an empty state, a command palette, an AI chat, a portfolio hero.
2. **Read this library.** Read `INDEX.md` and `taste.md` with the task in mind and pull the
   handful of ideas that could fit, including from areas that seem unrelated. The
   fill-in-the-blank form came from crossing an English worksheet with a car inquiry form;
   that kind of collision is where the good ideas are. Look at the frames, not only the words.
3. **Look wide in the catalogues.** For product screens and flows, pull several references
   from more than one of the catalogues under "Tools and libraries" in `INDEX.md`, favouring
   products known for craft. Astryx (Meta's design system) is the favourite: browse its
   templates even when the project doesn't use it. Mobbin and Refero answer "how do the best
   apps do X?", and Page Flows shows the steps between screens. Use their MCP servers when
   they're connected; otherwise browse the sites. If the user names a site they like, that's
   reference number one.
4. **Collect the best ideas.** For each reference, note the one or two things it does
   unusually well: "Linear's dense rows with hover actions", "Stripe's one-column checkout
   with inline validation", "the cursor is a lens onto a second layer". Show the user a few
   concrete directions, each saying which ideas it draws on, before you build. The best way
   to show them is pictures, not descriptions: [idea-board.md](idea-board.md) is a technique
   for that. You gather images of what you'd adapt (frames from this library, catalogue
   screens, live sites, the web), put them on one page with a line each on what you'd take,
   offer variations of one or combinations of two or three, and let the user pick.
5. **Combine and steal.** Build from the strongest ideas rather than averaging them. If your
   result looks worse than the references, go back and look again.

Steal ideas, patterns, structure and whole flows, not just screens. Don't copy logos, brand
assets or proprietary copy. For a big UI, send subagents to gather references in parallel.

It's fuel, not a menu. One strong idea carried through a page beats five effects stacked up,
and an idea has to suit the product: a drivable 3D world is perfect for a playful portfolio
and wrong for a clinic's booking page. Motion preferences, accessibility and performance
still apply to everything you take from here.

When the user reacts to an idea, in either direction, that belongs in `taste.md`.

The two kinds of source do different jobs. The catalogues show what works at scale for
everyday product screens, where craft shows in density, hierarchy and states. The ideas the
user sent are their own eye, and they give a page its character. A solid catalogue-backed
structure with one idea from this file carried through it is usually the right mix.
