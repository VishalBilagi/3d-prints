---
tags: [electronics, desk, two-color]
---

# Mini PC, switch and Pi stack

![Gray and red rack seen from the front. The mini PC looks out of the middle, the Raspberry Pi router box sits on the red top, and no cables show](mini-pc-stack.png)

![The rack from behind with its back panel off. Short blue network cables loop from the mini PC and the Pi down to the switch, and the power, screen and USB cables run down into a comb at desk level](cables-inside.png)

![The rack from behind with the red back panel on. Five cables leave side by side through the comb at the bottom](mini-pc-stack-back.png)

![The rack pulled apart: switch bay, mini PC bay, red tray, router box and back panel](how-it-stacks.png)

170 x 206 mm and 124 mm tall, in four parts. With the [Raspberry Pi 5 router](../pi-router/) on top it is 171 mm tall, or 197 mm with the antennas up.

All the cables run in a closed space behind the devices and leave through one row at the back, at desk level. From the bottom up, the rack holds a TP-Link TL-SG108 switch, a Minisforum UM760 Slim mini PC and the router box. The tiers drop into each other, with no screws or glue.

## Where the cables go

| Cable | Route |
|---|---|
| Mini PC to switch | A short loop inside. Use a 30 cm network cable |
| Pi to switch | Down through a notch in the red tray. Use a 50 cm network cable |
| Pi power | Down through the other notch, then out at the back |
| Mini PC power, screen and USB | Straight down, then out at the back |
| Switch power | Its socket faces the front, behind the slotted wall. The lead runs back over the top of the switch |

The comb at the back has ten V-shaped gaps, so there are five to spare. Each gap grips a cable of about 3.5 to 7 mm. Four slots in the middle floor take a strap or zip tie, to hold any spare length.

There is 68 mm behind the mini PC and 51 mm behind the switch. That fits straight plugs and a gentle bend. If your screen cable is thick and stiff, use one with a 90° plug.

## Putting it together

1. Plug the power lead into the switch. Set the switch in the bottom tier with its ports to the back, and lay the lead over the top of it.
2. Add the middle tier, the mini PC, the red tray and the router box.
3. From behind, plug everything in and press each cable that leaves into its own gap.
4. Slide the back panel down in its grooves. To open it again, pull it up by the handle. Nothing has to be unplugged.

To take the mini PC out, unplug it, lift it 5 mm and slide it out the front.

## What fits

| Item | Size used | Where it comes from |
|---|---|---|
| TP-Link TL-SG108 | 158 x 101 x 25 mm | [TP-Link](https://www.tp-link.com/business-networking/unmanaged-switch/tl-sg108/) |
| Its power socket | On the side away from the ports | [Version 1 user guide](https://images10.newegg.com/UploadFilesForNewegg/itemintelligence/TP-LINK/TL_SG108_V1_User_Guide_71065041452946245572.pdf) |
| Minisforum UM760 Slim, without feet | 130 x 126.5 x 50.3 mm | 5.12 x 4.98 x 1.98 in, as listed |
| Its rubber feet | 4.9 mm tall | Measured off pictures on the [Minisforum page](https://store.minisforum.com/products/minisforum-um760-slim) |
| Router box | 145 x 79 mm | [Its own folder](../pi-router/) |
| Plugs | 24 to 32 mm long outside the socket | Typical sizes, not measured |

The switch has 1 mm of room on each side and the mini PC has 0.75 mm. Measure both before printing. The devices and cables in the pictures are stand-ins.

## Airflow

The mini PC pulls air in from below and blows it out at the back. So its bay has a slotted floor, about 15 mm of space on each side, and 10 mm above. The openings in the back panel are about five times as large as the mini PC's own exhaust, and a low sill under the PC keeps warm air from going back in.

This is worked out from the size of the openings. Heat has not been tested, so check how warm the mini PC gets in the first few days. If it runs hot, leave the back panel off.

## Files

- `switch-bay.stl`: bottom tier, print in gray.
- `mini-pc-bay.stl`: middle tier, print in gray.
- `pi-tray.stl`: top tray, print in red.
- `back-panel.stl`: sliding back, print in red.
- `assembled-preview.3mf`: everything together, only for looking at.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/Qd26bqajejQjj1vfwGvVyD). The sizes are the `param` lines at the top of `base.part`, `middle.part`, `tray.part` and `back.part`. The other files are the stand-in devices and cables.

## Print settings

| Setting | Value |
|---|---|
| Material | PETG. PLA can soften in the warm air around a mini PC |
| Layer height | 0.2 mm, first layer 0.2 mm |
| Walls and infill | 3 walls, 15% |
| Supports | None |
| Filament | About 340 g gray and 135 g red |

Print the four parts as separate prints, so there is no swap partway through. All files open the right way up.

## How it turned out

Not printed yet. On the computer, every plug and cable has room, and the back panel slides past all of them. In a simulation with guessed weights, a sideways push of 7 N (about 700 g) at the top did not move the stack. At 10 N it slid across the desk and did not tip over.
