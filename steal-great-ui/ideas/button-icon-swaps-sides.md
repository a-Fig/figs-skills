---
title: Icon that swaps sides on hover
area: Buttons and hover
tags: [button, hover, arrow, icon, cta]
added: 2026-12-09
---

# Icon that swaps sides on hover

The button's icon leaves one end and a new one arrives at the other, pushing the label over: a round ↗ shrinks away on the right and grows back as → on the left; a plain arrow slides out right and back in left; an Apple logo slides out and an arrow slides in.

![frames](../media/button-icon-swaps-sides-1.jpg)
![frames](../media/button-icon-swaps-sides-2.jpg)
![frames](../media/button-icon-swaps-sides-3.jpg)

**What it is.** Three versions of one move, seen on three sites:

- *Side swap* (Zachwyt): a white "Kup voucher" pill with a yellow ↗ circle beside it on an orange page. On hover the circle scales down to nothing on the right while a new yellow circle with → grows out of nothing on the left, and the pill slides right to make room.
- *Arrow shift* (details.so Vault): a frosted "Join for free →" pill over a photo. The arrow slides out of the right edge and a copy slides in from the left, pushing the text along.
- *Liquid glass* (Onlook): a frosted glass "Download for Mac" button with the Apple logo on its left. Hover slides the logo out and an arrow in on the right; the label shifts left. Leaving swaps them back.

**Why it works.** The icon on the left says what the thing is (an app for Mac, a voucher); the icon on the right says what happens when you click. Swapping on hover turns a label into an action at the moment you're deciding. It's quiet enough to use on every button of a site.

**Where it fits.** Almost anywhere: download buttons (platform logo becomes arrow), shop CTAs, nav pills. A good default upgrade for any button with an icon. The playful version is [Bouncy button whose label tilts](button-bouncy-tilt.md); the glass surface pairs with [Frosted glass footer](frosted-glass-footer.md).

**Building it.** Put an icon slot on each side of the label, both in the DOM. At rest the left one is `width: 0; scale: 0` (or `translateX(-100%)` inside `overflow: hidden`) and the right one is full size; on hover swap them. Animate `width` (or a grid column via `grid-template-columns`) so the label is pushed rather than jumping. 300 to 450 ms with an ease-out is enough. For the glass: `background: rgb(255 255 255 / 0.12); backdrop-filter: blur(16px) saturate(1.4); border: 1px solid rgb(255 255 255 / 0.2)`.

## Seen

- Zachwyt (site not found: the frames show a Polish voucher page, "dowolną kwotę do wykorzystania w salonie"; zachwyt.com is a Polish clothing brand that may or may not be it), shown in @kopp (Kopp, web designer)'s reel "11 buttons that don't feel like AI slop" (2026-12-04, around 0:11): https://www.instagram.com/p/Dgi0rGOIn31/
- [details.so Vault](https://www.details.so/vault) (paid snippet library, $19/month), same reel (around 0:12): https://www.instagram.com/p/Dgi0rGOIn31/
- [Onlook](https://onlook.cam/) (a Mac menu bar app for Ring cameras, not the Onlook design tool), same reel (around 0:22): https://www.instagram.com/p/Dgi0rGOIn31/
