---
tags: [electronics, desk, two-color]
---
# Mini PC and switch dock

![Angular gray dock with slanted cuts in its sides that show red behind. A dark mini PC sits in a red cradle on top. Below it a network switch faces forward, flush with the front, with two short blue cables looped into its ports](mini-pc-stack.png)

![Seen straight on: all eight ports of the switch are open at the front, under the mini PC](ports.png)

![The dock from behind. The mini PC's plugs are level with the back edge, and five cables run off across the desk](mini-pc-stack-back.png)

![The dock pulled apart: gray dock, red cradle, mini PC and switch](how-it-stacks.png)

180 x 142 mm and 114 mm tall, in two parts. It holds a TP-Link TL-SG108 switch with a Minisforum UM760 Slim mini PC above it.

The switch sits flush with the front, 1.5 mm behind the edge, so all eight ports are in plain reach. The mini PC's own ports are level with the back edge. Its shape matches the [headset stand](../headset-stand/).

## Where the cables go

| Cable | Route |
|---|---|
| Mini PC to switch | From the back of the mini PC, through the gap over the switch, then a short loop into a port. Use a slim 0.5 m network cable |
| Raspberry Pi and other network cables | In through the same gap from the back, or straight in at the front |
| Switch power | Plugs in at the back, inside the dock |
| Mini PC power, screen and USB | Straight out at the back |

The gap over the switch is 15 mm high, so a normal network plug fits through. The loops in front are drawn with slim cables, about 4 mm thick. Thicker ones need a wider loop.

## Putting it together

1. Stick a small rubber foot under each corner of the dock. Without them it can slide on a smooth desk when you push a plug in.
2. From behind, lift the switch about 3 mm over the two low stops and slide it forward until it meets the front corners. Its ports face the front.
3. Run the network cables through the gap over the switch.
4. Drop the red cradle in. Its notches fit over four pegs.
5. Set the mini PC in from above, between the four corners, and plug everything in.

## What fits

| Item | Size used | Where it comes from |
|---|---|---|
| TP-Link TL-SG108 | 158 x 101 x 25 mm | [TP-Link](https://www.tp-link.com/business-networking/unmanaged-switch/tl-sg108/) |
| Its power socket | On the side away from the ports | [Version 1 user guide](https://images10.newegg.com/UploadFilesForNewegg/itemintelligence/TP-LINK/TL_SG108_V1_User_Guide_71065041452946245572.pdf) |
| Minisforum UM760 Slim, without feet | 130 x 126.5 x 50.3 mm | 5.12 x 4.98 x 1.98 in, as listed |
| Its rubber feet | 4.9 mm tall | Measured off pictures on the [Minisforum page](https://store.minisforum.com/products/minisforum-um760-slim) |
| Plugs | 24 to 30 mm long outside the socket | Typical sizes, not measured |

The switch has 1 mm of room on each side and the mini PC has 0.6 mm. Measure both before printing. The devices and cables in the pictures are stand-ins.

## Airflow

The mini PC pulls air in from below and blows it out at the back. The cradle's floor has slanted slots over the open gap above the switch, and the top and back of the mini PC are open.

Heat has not been tested, so check how warm the mini PC gets in the first few days.

## Files

- `dock.stl`: the dock, print in gray.
- `red-cradle.stl`: the cradle, print in red.
- `assembled-preview.3mf`: everything together, only for looking at.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/Qd26bqajejQjj1vfwGvVyD). The sizes are the `param` lines at the top of `body.part` and `cradle.part`. The other files are the stand-in devices and cables.

## Print settings

| Setting | Value |
|---|---|
| Material | PETG. PLA can soften in the warm air around a mini PC |
| Layer height | 0.2 mm, first layer 0.2 mm |
| Walls and infill | 3 walls, 15% |
| Supports | None |
| Filament | About 150 g gray and 95 g red |

Print the two parts as separate prints, so there is no swap partway through. Both files open the right way up.

## How it turned out

Not printed yet. On the computer, every plug and cable has room, the switch slides in and the mini PC lifts out. In a simulation with guessed weights and no rubber feet, a sideways push of 4 N (about 400 g) at the top did not move the dock. At 7 N and 10 N it slid across the desk and did not tip over.
