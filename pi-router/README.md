---
tags: [electronics, desk, two-color]
colors: [gray, red above 49 mm]
---

# Raspberry Pi 5 router enclosure

![Smooth gray box with a red lid, slim vents and a small Wi-Fi symbol. A Wi-Fi adapter plugged into the Raspberry Pi inside sticks out of the right end with two upright antennas](pi-router.png)

145 x 79 mm and 52 mm tall, in two parts. It holds a Raspberry Pi 5 in its 52Pi metal case, with a Panda PAU0F Wi-Fi adapter plugged straight into it. Only the end of the adapter sticks out, so both antennas swing freely.

## What fits

| Item | Size used | Where it comes from |
|---|---|---|
| 52Pi C-0049 case with fan | 95 x 65 x 35 mm | [The Pi Hut listing](https://thepihut.com/products/black-aluminum-case-with-heatsink-fan-for-raspberry-pi-5) |
| Panda PAU0F adapter, overall | 82.21 x 36.33 x 10.67 mm | The box |
| Panda PAU0F body, without plug and antennas | 69 x 26.4 mm | Read off a photo |

There is 1 mm of room on each side of the metal case, so measure it before printing. The dark parts in the picture are rough stand-ins.

## Which USB port for the adapter

The box has room for the adapter in any of the four USB ports.

- **Upper blue port (USB 3):** the fastest, but the adapter sits right against the Ethernet plug. Try both together before printing.
- **Upper black port (USB 2):** leaves about 18 mm to the Ethernet plug, but is slower.

The adapter is wide, so it also covers parts of the USB ports around it.

## Getting to the ports

| Side | Opening | For |
|---|---|---|
| Right | 65 mm wide | Adapter, Ethernet and USB cables |
| Front left | 53 mm wide | USB-C power and both micro HDMI ports |
| Front right | 26 mm wide | Reaching the Ethernet plug |
| Left | 48 mm wide, with a finger notch in the floor | Memory card and power button |

Every opening runs up to the lid, and the lid lifts off without tools. So the Pi can go in from above with the adapter already plugged in.

## Files

- `router-body.stl` and `router-lid.stl`: open these in Bambu Studio.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/NFcDov25LW2jPuQKEboiuw). The sizes are the `param` lines at the top of `body.part`.

## Print settings

| Setting | Value |
|---|---|
| Material | PETG. PLA can soften near a hot metal case |
| Layer height | 0.2 mm, first layer 0.2 mm |
| Walls and infill | 3 walls, 20% |
| Supports | None |
| Filament | About 95 g for both parts |

Print the body in gray and the lid in red as two separate prints, so there is no swap partway through. Both files open the right way up: the body on its base, the lid on its top face.

## How it turned out

Not printed yet.
