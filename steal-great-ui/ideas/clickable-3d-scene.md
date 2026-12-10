---
title: Objects in a 3D scene are the buttons
area: 3D worlds and galleries
tags: [3d, navigation, product, isometric, robotics]
added: 2026-12-09
---

# Objects in a 3D scene are the buttons

A robot dog stands in a dark 3D scene; the camera swings to an isometric view, and the robot itself, outlined in a red box, is what you click.

![frames](../media/clickable-3d-scene-1.jpg)

**What it is.** Mecha Corporation's site (an autonomous-robotics company). It opens head-on: "Mecha Corporation" in big white type over a stone wall, with their K9 quadruped standing on a grid floor. Then the camera swings round into a tilted isometric view, and the type lies down on the floor plane in perspective. Objects in the scene become buttons: the robot gets a red wireframe box and a tag ("K9 QUADRUPED 1.0"), a red radar ring spreads under it, and a red terrain line rises at the edge. Small HUD text names the scene ("K9 FIELD TEST 2026, San Francisco", "STONE WALL / LAVA FIELD").

**Why it works.** The product is right there as the interface, so clicking means looking closer at the real thing. The engineering-HUD styling (bounding boxes, labels, one red accent on black) matches what the company does, which makes it feel specific rather than decorative. Type laid on the 3D floor is a strong, unusual move.

**Where it fits.** Hardware, robotics, cars, drones, any physical product with parts worth pointing at; also a hero for a technical company. Pairs with [exploded view on scroll](exploded-view.md) and [isometric explainer figures](isometric-explainer-figures.md). Keep a normal nav as well; the scene shouldn't be the only way around.

**Building it.** three.js / [React Three Fiber](react-three-fiber.md): the robot as a glTF, raycast for hover and click (drei's `onClick` on meshes), a `Box3Helper`-style wireframe and an HTML label (drei `<Html>`) on the hovered object. Animate the camera between two set positions with GSAP or drei's `CameraControls`. Put the headline in the scene as a `Text` mesh on the floor so it tilts with the camera.

## Seen

- [Mecha Corporation](https://www.mechacorp.ai/), shown in @bendoescareer's reel "All websites are in my bio :)" ("EPIC website effects": 3D environment) (2026-12-09, around 0:18): https://www.instagram.com/p/Dgt1cI2tKok/
