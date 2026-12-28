---
tags: [electronics, desk, one-color]
---
# Desk rack

![Boxy gray desk rack with three front plates. The mini PC sits level with the bottom plate, the network switch with its ports in front is above it, and the top plate is blank](desk-rack.png)

![The rack from behind: open, with the cables running out across the desk](desk-rack-back.png)

![The rack pulled apart: two side frames, a top, a bottom, two trays and a blank plate](how-it-goes-together.png)

![A second, shorter pair of side frames going in between the rack and its top](how-it-grows.png)

A small server rack for the desk, 254 x 209 mm and 199 mm tall. It holds a Minisforum UM760 Slim mini PC and a TP-Link TL-SG108 switch, with one slot free. Everything sits level with the front, and the switch ports are in plain reach.

It follows the 10-inch rack standard, the small version of a normal server rack. Shelves, patch panels and blank plates made for 10-inch racks should bolt on, whether bought or printed.

## Adding to it

Rack height is counted in units (U). One unit is 44.45 mm.

| Slot | What is in it |
|---|---|
| 1 and 2 | Mini PC |
| 3 | Switch |
| 4 | Free, behind a blank plate |

- **One more thing:** take off the blank plate and bolt a 1U part in its place.
- **More room:** print two of `side-2u.stl`, take the top off, bolt them on and put the top back. That makes six slots.
- **Another order:** every plate has the same holes, so the units can swap places.

Parts for other gear must be 10-inch wide, bolt on at the front only, and be less than about 190 mm deep.

## Parts to print

| File | Copies | Filament | Settings |
|---|---|---|---|
| `side.stl` | 2 | 94 g each | 3 walls, 15% infill |
| `bottom.stl` | 1 | 84 g | 3 walls, 15% infill |
| `top.stl` | 1 | 206 g | 3 walls, 15% infill |
| `mini-pc-2u.stl` | 1 | 267 g | 4 walls, 100% infill |
| `switch-1u.stl` | 1 | 160 g | 4 walls, 100% infill |
| `blank-1u.stl` | 1 | 34 g | 3 walls, 15% infill |
| `side-2u.stl` | 2, only to make it taller | 67 g each | 3 walls, 15% infill |

About 940 g in all, so most of a 1 kg roll.

Print in PETG with 0.2 mm layers and no supports. PLA can soften in the warm air around a mini PC. Each file opens the right way up and needs its own plate. The two trays and the blank plate lie at an angle, because that is the only way they fit the A1's bed.

**Do not lower the infill on the two trays.** They hang from their front plates, and a test with 15% infill came out too weak.

## Also needed

- 20 M6 x 20 button-head screws and 20 plain M6 nuts: 12 for the front plates, 8 for the top and bottom.
- 4 more M6 x 25 screws and nuts for each extra pair of sides.
- Four stick-on rubber feet.
- A slim 0.5 m network cable from the mini PC to the switch.

## Putting it together

1. Push the nuts into the slots on the inside of the side frames. The slots keep them from turning.
2. Screw the bottom to both sides from below, then the top from above. Stick the rubber feet under the corners.
3. Screw on the front plates.
4. From behind, lift each device over the two low stops at the back of its tray, slide it forward and set it down. The mini PC needs a lift of about 12 mm, the switch about 6 mm.
5. Run the network cables through the windows beside the switch and plug them in at the front. Everything else plugs in at the open back.

## What fits

| Item | Size used | Where it comes from |
|---|---|---|
| TP-Link TL-SG108 | 158 x 101 x 25 mm | [TP-Link](https://www.tp-link.com/business-networking/unmanaged-switch/tl-sg108/) |
| Minisforum UM760 Slim, without feet | 130 x 126.5 x 50.3 mm | 5.12 x 4.98 x 1.98 in, as listed |
| Its rubber feet | 4.9 mm tall | Measured off pictures on the [Minisforum page](https://store.minisforum.com/products/minisforum-um760-slim) |
| Rack holes | 236.525 mm apart, three to a unit | [Mini rack notes by Jeff Geerling](https://github.com/geerlingguy/mini-rack), [rack hole spacing](https://digital-loggers.com/rackspecs.html) |

Measure both devices before printing. The devices and cables in the pictures are stand-ins.

## Files

- `assembled-preview.3mf`: everything together, only for looking at.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/9kn7Tn1ee98B3o5rfFUnEV). The sizes are the `param` lines at the top of each `.part` file. `main.asm` sets which slot each unit is in.

## How it turned out

Not printed yet. These are results from computer models:

| Test | Load | Result |
|---|---|---|
| Mini PC tray | 1 kg for 10 years at 40 °C | Holds 3.4 times that, sags 0.7 mm |
| Switch tray | 0.7 kg for 10 years at 40 °C | Holds 3.6 times that, sags 0.6 mm |
| Top | 5 kg for 10 years at 30 °C | Holds 6.4 times that, sags 1.6 mm |
| Bump from the side or front | 6 N, about 600 g | Stays put |

The weights of the devices are guesses on the high side. Heat has not been tested, so check how warm the mini PC gets in the first few days.
