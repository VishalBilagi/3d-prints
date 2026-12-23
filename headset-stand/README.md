---
tags: [desk, headset, two-color]
---

# Sit-down headset stand

![Low gray stand with four slotted wings and a red liner. A black headset stands in it on its ear cushions, with the cups leaning in toward each other](headset-stand.png)

![The same stand without the headset, showing two red pockets that lean away from each other and meet in a ridge](headset-stand-empty.png)

150 x 171 mm and 100 mm tall, in two parts. A Turtle Beach Stealth 700 Gen 2 stands in it on its earcups, like in a charging dock, but with no charging.

At rest, the cups of this headset lean in and nearly touch at the bottom. So the red cradle has two pockets that lean the same way and meet in a low ridge. The ear cushions wedge between the front and back wings. The cradle presses into a gray shell, and a shallow dish in the shell keeps the cups from sliding outward. The sides stay open, to keep pressure off the buttons, wheels and mic.

## What fits

The shape comes from photos of the headset in reviews, scaled by a game controller in one of them. Expect it to be right to a few millimeters.

| Part of the headset | Drawn as | Where it comes from |
|---|---|---|
| Cushion | 112 x 92 x 28 mm | Photos, and replacement cushions from [Wicked Cushions](https://wickedcushions.com/products/turtle-beach-stealth-700-gen-2-earpads) (113 x 93 x 28 mm) |
| Lean of each cup | 28° | Photos show 21° to 32° |
| Gap between the cushions at the bottom | 8 mm | Most photos show 0 to 8 mm |

Smaller cushions, such as the [Brainwavz](https://www.brainwavzaudio.com/products/replacement-earpads-for-turtlebeach-stealth-700-gen-2-stealth-700-gen-2-max-wireless-headsets-soft-pu-leather-with-high-grade-memory) ones at 106 x 88 x 28 mm, sit looser. For those, change `cushion_tall` and `cushion_wide` in the source first.

## Files

- `headset-stand-shell.stl`: print in gray.
- `headset-stand-cradle.stl`: print in red.
- `assembled-preview.3mf`: both parts together, only for looking at.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/RCx5tCQaxgu6dQRwYnoRox). The sizes are the `param` lines at the top of `cradle.part`. `headset.part` is a model of the headset, only for checking the fit.

## Print settings

| Setting | Value |
|---|---|
| Material | PLA |
| Layer height | 0.2 mm, first layer 0.2 mm |
| Walls and infill | 3 walls, 15% |
| Supports | None |
| Filament | About 140 g gray and 61 g red |

Print the two parts as separate prints, so there is no swap partway through. Both files open the right way up.

Then press the cradle straight down into the shell. Six thin ribs on it crush a little to hold it. If it feels loose, add a drop of glue.

## How it turned out

Not printed yet. In a simulation, pushing the top of the headband forward or back with 2 N (about 200 g) did not move it. At 2.5 N the stand rocked and slid, then settled upright.
