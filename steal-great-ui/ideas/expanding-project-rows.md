---
title: Project rows that open up with parallax
area: Lists and services
tags: [list, projects, scroll, parallax, image]
added: 2026-12-09
---

# Project rows that open up with parallax

On a black "all projects" page, each project starts as a thin strip of image and grows taller as you scroll, with the photo moving inside its frame.

![frames](../media/expanding-project-rows-1.jpg)

**What it is.** A dark index: project names in a narrow left column, a wide image column on the right. Each image row begins as a short letterbox slice and expands vertically to a big frame as it reaches the middle of the screen, while the photo inside moves slower than the frame (parallax), so you see more of the building as it opens. The next row is already peeking in below as a slice.

**Why it works.** You get a dense list (many projects visible as strips) and big images (each one opens fully) without a separate gallery page. The parallax makes renders and photos feel like windows rather than thumbnails.

**Where it fits.** Architecture, property, photography and any portfolio with strong landscape images. Less good when images are screenshots.

**Building it.** Each row: a wrapper whose height is scrubbed from ~15vh to ~70vh with a `view()` timeline or ScrollTrigger, `overflow: hidden`, and an image that's 130% tall with its own `translateY` scrubbed in the opposite direction. Lazy-load the images.

## Seen

- [DHK Architects](https://www.dhk.co.za/), shown in @kopp (Kopp, web designer)'s reel "10 services sections that don't feel like AI slop" (2026-12-02, around 0:33): https://www.instagram.com/p/DgdsqAfKSs0/
