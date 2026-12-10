---
title: Dot-matrix file drop zone
area: Forms and copy
tags: [upload, drag-and-drop, dither, micro-interaction, dots]
added: 2026-12-09
---

# Dot-matrix file drop zone

An upload box whose background is a faint grid of dots. Drag a file over it and the dots swell into a dark halo around the cursor; drop it and the box turns into a dithered, pixel-block preview of the image filling in as it uploads ("1.4 MB/s, 6 s left").

![frames](../media/dot-matrix-drop-zone-1.jpg)

**What it is.** A rounded card with a dashed border, a small upload icon and "Drop an image to upload / or browse. JPG, PNG or HEIC, up to 25 MB". The card is filled with a fine dot grid. While a file is dragged over it (the file shows as a little tag with a thumbnail and "studio-shoot-04.jpg" in mono type), dots near the pointer grow larger and darker, like a halftone lens following the cursor. On drop, the card becomes the file: a coarse black-and-white pixel version of the image builds up, with the filename, size and a progress bar under it.

**Why it works.** Drop zones are one of the most generic pieces of UI there is. This keeps the familiar layout and wording, so nobody's confused, and puts all the character in the response: the box visibly notices the file, and the upload progress is shown as the image itself resolving rather than a bar alone. The halftone look is consistent from idle to done.

**Where it fits.** Any upload: creative tools, profile photos, attachments in an AI chat, portfolio CMSs. Same family as [content that decodes in through ASCII](ascii-decode-loading.md): loading shown as the content resolving. Keep the plain text and the browse link for keyboard and screen-reader users.

**Building it.** A canvas behind the card draws the dot grid; on `dragover`, scale each dot's radius by its distance to the pointer (a smooth falloff, eased each frame). On drop, read the file into an `ImageBitmap`, downsample it to the grid size, threshold or Bayer-dither each cell to black or paper, and reveal cells progressively in step with upload progress (random order or a sweep), then cross-fade to the real image when done. Respect `prefers-reduced-motion` by skipping the reveal. This exact block is in Bencho's paid set, not its free repo, so rebuild it rather than copy it; see [Bencho](bencho.md).

## Seen

- [Bencho](https://bencho.dev), shown in @pierredelcourr (Pierre)'s reel "Save these components for your next project." (2026-12-04, around 0:00): https://www.instagram.com/p/Dghu02nIVbv/
