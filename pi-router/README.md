---
tags: [electronics, desk, two-color]
colors: [gray, red above 49 mm]
---

# Raspberry Pi 5 router enclosure

![Gray open-sided enclosure with a red slotted lid, a Raspberry Pi case inside and a Wi-Fi adapter with two upright antennas lying on a raised deck at the back](pi-router.png)

107 x 116 mm and 60 mm tall without the antennas, in two parts. It holds a Raspberry Pi 5 inside its 52Pi metal case, with a Panda PAU0F Wi-Fi adapter lying flat on a deck behind it.

## What fits

| Item | Size used | Where it comes from |
|---|---|---|
| 52Pi C-0049 case with fan | 95 x 65 x 35 mm | [The Pi Hut listing](https://thepihut.com/products/black-aluminum-case-with-heatsink-fan-for-raspberry-pi-5) |
| Panda PAU0F adapter, overall | 82.21 x 36.33 x 10.67 mm | The box |
| Panda PAU0F body, without plug and antennas | 69 x 26.5 mm | Read off a photo, so measure it |

There is 1 mm of room on each side of the Pi case, and 1 mm in total across the adapter's body. Measure both before printing. The dark parts in the picture are rough stand-ins.

## Getting to the ports

| Side | Opening | For |
|---|---|---|
| Right | 56 mm wide | Ethernet and all four USB ports |
| Front | 56 mm wide | USB-C power and both micro HDMI ports |
| Left | 52 mm wide, with a finger notch in the floor | Memory card and power button |
| Back | Raised deck, open above | Adapter, with its plug facing the USB side |
| Under the deck | Tunnel open at both ends | Spare cable |

The openings run the full height, because the exact port positions on the metal case weren't available. The lid lifts off without tools.

## Connecting the adapter

The adapter is listed with a [USB-A plug](https://techinfodepot.shoutwiki.com/wiki/Panda_Wireless_PAU0F), and its box describes the included cable as being for a USB-C port. The Pi 5's USB-C port is for power, so use a short USB 3.0 extension cable, USB-A male to USB-A female, from the adapter to a USB port on the right.

1. Swing both antennas up, then lower the adapter between the four cheeks with its plug toward the USB side.
2. Push the cable onto the plug. The two posts beside it hold the adapter when the cable is pulled.
3. If the cable tries to lift the adapter, pass a strap up to 10 mm wide through the two slots and over it.

The antennas can point straight out, stand up, or lean back over the adapter. Lift the adapter out to fold them flat.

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
| Filament | About 109 g for both parts |

Print the body in gray and the lid in red as two separate prints, so there is no swap partway through. Both files open the right way up: the body on its base, the lid on its top face.

## How it turned out

Not printed yet.
