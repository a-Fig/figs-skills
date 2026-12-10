---
title: Background reveal footer
area: Footers
tags: [footer, scroll, image, fade]
added: 2026-12-09
---

# Background reveal footer

Above a white footer with a giant "Zenarate" wordmark, the page fades into a blurry landscape photo, the closing line turns white over it, and then the footer comes up over the photo.

![frames](../media/background-reveal-footer-1.jpg)

**What it is.** The page is white. Near the end, a soft-focus photo (sky, hills, greenery) fades in behind the content, and the closing sentence ("Let's make every customer experience better than the last, together.") changes from dark to white text as the image arrives. Scrolling on, the white footer (newsletter field, link columns, huge serif wordmark across the bottom) slides up and covers the lower half of the photo.

**Why it works.** It gives a B2B software site one quiet, emotional beat at the very end, with no new layout: just an image, a colour flip on one line, and a sheet sliding over it. The blur keeps it atmospheric rather than a stock photo.

**Where it fits.** SaaS and B2B pages that are otherwise all white and text, as a final breath before the footer. Also good with a short looping video.

**Building it.** A sticky full-height layer behind the last section with the image at `opacity: 0`, scrubbed to `1` by a `view()` timeline on the closing section; the text colour scrubbed on the same timeline. The footer is a normal block with a solid background and a higher `z-index`, so it naturally scrolls over the sticky image.

## Seen

- [Zenarate](https://www.zenarate.com/), shown in @kopp (Kopp, web designer)'s reel "7 footers that don't feel like AI slop" (2026-12-08, around 0:16): https://www.instagram.com/p/DgtEFA2ItQ-/
