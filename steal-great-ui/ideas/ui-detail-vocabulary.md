---
title: 20 UI details to ask for by name
area: Collage and texture
tags: [vocabulary, prompt, texture, motion, sound, microinteraction]
added: 2026-12-09
---

# 20 UI details to ask for by name

Twenty small, named finishing touches (textures, text motion, scroll moves, cursors and sounds) that an agent will build if you name them and won't if you don't.

![frames](../media/ui-detail-vocabulary-1.jpg)

**What it is.** A reel listing twenty things to type into Claude, each shown on a real page, with the claim that AI-built sites look the same "because nobody asks for any of these". Unlike [20 animated styles](animation-style-vocabulary.md), which are whole looks for one decorative piece, these are details applied to an ordinary site: a surface, a text reveal, a footer, a sound.

| Detail | What it is | Related notes here |
| --- | --- | --- |
| Grainy gradient | Soft gradient with film grain over it | [grainy moving gradient](grainy-shader-gradient.md) |
| Pixel gradient | A gradient built from visible dots or pixels that step in size ("Light, rendered one dot at a time") | |
| Mesh gradient | Several color points blending freely, not a straight two-stop ramp | [liquid gradient you stir](liquid-gradient-cursor.md) |
| Dithered image | A photo redrawn in one-bit dot patterns | [shader effects on real HTML](shaders-on-real-html.md) |
| Halftone | Print-style dots of varying size over an image or gradient | |
| Paper texture | A fibrous paper surface behind flat UI | [stacked shader scenes](stacked-shader-scenes.md) |
| Fluted glass | Reeded glass in front of an image, slicing it into vertical strips | |
| Blur-in text | Words fade in from a blur as they appear | |
| Text scramble | Letters cycle through random characters before settling ("Hacking into the mainframe...") | [ripple transition between videos](ink-ripple-video-transition.md) |
| Word-by-word reveal | A paragraph darkens word by word as you scroll through it | |
| Parallax hero | Foreground and background layers move at different speeds (an astronaut over Earth) | [stacked shader scenes](stacked-shader-scenes.md) |
| Stacking scroll cards | Section cards pin and pile on top of each other as you scroll | |
| Page transitions | Animated handover between pages instead of a hard reload | [ripple transition between videos](ink-ripple-video-transition.md) |
| Logo marquee | A row of client or tool logos scrolling sideways on a loop | |
| Spotlight cursor | A soft light follows the cursor over a dark card or grid | [cursor X-ray reveal](cursor-xray-reveal.md) |
| Custom cursor | A cursor that changes shape or label over things you can click or play | |
| Fade-out logo footer | A huge wordmark at the very bottom, fading or cut off at the page edge | [blurred logo footer](blurred-logo-footer.md), [loader to giant type](loader-to-giant-type.md) |
| Click sounds | A short, quiet tick when buttons are pressed | |
| Hover sounds | A softer tone when the pointer enters an item | |
| Toggle sounds | A click-in / click-out sound on switches | |

**Why it works.** Each item is small, but together they are the difference between a template and a made thing, and a name is all a brief needs. The texture items echo print and photography; the sound items are almost never done on the web, which makes them stand out (with the usual caution: quiet, short, off by default or easy to mute).

**Where it fits.** A checklist when polishing any page: pick one surface, one text motion and one or two interaction details, not all twenty. Several are already common (logo marquee, parallax hero, stacking cards), so they don't lift a page on their own; the textures and sounds are the rarer ones.

**Building it.** The texture items are all in [Paper Shaders](https://shaders.paper.design) (free, Apache-2.0): grain gradient, mesh gradient, image dithering, halftone dots, paper texture and fluted glass. Text effects are a few lines with GSAP (SplitText, ScrambleText, ScrollTrigger) or Motion. Stacking cards are `position: sticky` with a scale-down on the one beneath. Page transitions: the View Transitions API. Sounds: small audio sprites played with the Web Audio API or a hook like `use-sound`, gated by a mute toggle. He offers his full list and an "inspiration doc" behind "comment INSPO"; not public, so not filed.

## Seen

- Twenty examples, shown in @hugomxnning (Hugo Manning)'s reel "20 things to make your website look less AI-made" (2026-11-21, around 0:00): https://www.instagram.com/p/DgBPH9DEfsP/
