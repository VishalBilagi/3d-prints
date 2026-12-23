---
tags: [electronics, desk, two-color]
---

# Mini PC, switch and Pi stack

![Three-tier gray and red rack. A blue network switch sits at the bottom, a dark mini PC in the middle, and the Raspberry Pi router box with two antennas on a red tray on top](mini-pc-stack.png)

![The same rack from behind, with the ports of the mini PC in the open, a tall cable slot beside the switch, and the Pi's power and HDMI ports facing back](mini-pc-stack-back.png)

![The rack pulled apart: switch bay, mini PC bay, red tray and router box, one above the other](how-it-stacks.png)

170 x 136 mm and 124 mm tall, in three parts. With the [Raspberry Pi 5 router](../pi-router/) on top it is 171 mm tall, or 197 mm with the antennas up.

From the bottom up, it holds a TP-Link TL-SG108 switch, a Minisforum UM760 Slim mini PC and the router box. Small tongues on top of the walls drop into pockets under the next tier, so it needs no screws or glue. Front and back are open on both lower tiers.

## What fits

| Item | Size used | Where it comes from |
|---|---|---|
| TP-Link TL-SG108 | 158 x 101 x 25 mm | [TP-Link](https://www.tp-link.com/business-networking/unmanaged-switch/tl-sg108/) |
| Minisforum UM760 Slim, without feet | 130 x 126.5 x 50.3 mm | 5.12 x 4.98 x 1.98 in, as listed |
| Its rubber feet | 4.9 mm tall | Measured off pictures on the [Minisforum page](https://store.minisforum.com/products/minisforum-um760-slim) |
| Router box | 145 x 79 mm | [Its own folder](../pi-router/) |

The switch has 1 mm of room on each side and the mini PC has 0.75 mm. Measure both before printing. The devices in the pictures are stand-ins.

## Airflow

The mini PC pulls air in from below and blows it out at the back. So its bay has a slotted floor, about 15 mm of space on each side, and 10 mm above. There is 13 mm of air between the switch and that floor, and the red tray has slots under the router box.

This is worked out from the size of the openings. Heat has not been tested, so check how warm the mini PC gets in the first few days.

## Cables

- **Mini PC:** everything on its back stays in reach. To take it out, lift it 5 mm and slide it forward. Nothing above it has to move.
- **Switch:** the network ports face the front. To have those cables at the back, turn the bottom tier around, since every tier fits both ways. The tall slot in each side wall is for the power lead.
- **Router:** power and HDMI face the back, the network cable and antennas are on the left, and the memory card is on the right.

## Files

- `switch-bay.stl`: bottom tier, print in gray.
- `mini-pc-bay.stl`: middle tier, print in gray.
- `pi-tray.stl`: top tray, print in red.
- `assembled-preview.3mf`: everything together, only for looking at.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/Qd26bqajejQjj1vfwGvVyD). The sizes are the `param` lines at the top of `base.part`, `middle.part` and `tray.part`. The other files are the stand-in devices.

## Print settings

| Setting | Value |
|---|---|
| Material | PETG. PLA can soften in the warm air around a mini PC |
| Layer height | 0.2 mm, first layer 0.2 mm |
| Walls and infill | 3 walls, 15% |
| Supports | None |
| Filament | About 200 g gray and 75 g red |

Print the three parts as separate prints, so there is no swap partway through. All three files open the right way up.

Print `pi-tray.stl` first. It is the smallest, and the router box should drop between its four corners.

## How it turned out

Not printed yet. In a simulation with guessed weights, a sideways push of 4 N (about 400 g) at the top did not move the stack. At 7 N and 10 N it slid across the desk and did not tip over.
