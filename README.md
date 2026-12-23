# 3D prints

**[Browse the models in 3D](https://vishalbilagi.github.io/3d-prints/)**

My 3D printing projects.

## Setup

- **Printer:** Bambu Lab A1
- **Filament:** gray and red
- **Color changes:** manual (no automatic filament changer)

## Layout

Each print gets its own folder with the model files, the print settings used, and notes on how it turned out.

The [gallery site](https://vishalbilagi.github.io/3d-prints/) shows every folder that holds an `.stl`, `.3mf` or `.obj` file, and updates by itself after a push to `main`. To set how a print appears, start its README with:

```
---
tags: [kitchen, two-color]
colors: [gray, red above 3 mm]
---
```

Both lines are optional. The site takes the title, description and notes from the rest of the README. To try it on a computer, run `npm ci && npm run build` in `site/`, then `python3 -m http.server -d ../_site`.

## Prints

| Print | Size | Swap to red at |
|---|---|---|
| [Key and wallet tray](key-organizer/) | 208 x 160 mm | No swap |
| [Sit-down headset stand](headset-stand/) | 150 x 171 mm | No swap, cradle printed separately in red |
| [Raspberry Pi 5 router enclosure](pi-router/) | 145 x 79 mm | No swap, lid printed separately in red |
| [Lego car racetrack stand](lego-racetrack-stand/) | 373 x 209 mm | No swap, curbs and wheel stops printed separately in red |
| [F1 car display stand](f1-car-stand/) | 216 x 176 mm | No swap |
| [F1 car display stand, version 2](f1-car-stand-v2/) | 209 x 142 mm | No swap |
| [Mini PC, switch and Pi stack](mini-pc-stack/) | 170 x 206 mm | No swap, top tray and back panel printed separately in red |

## Swapping filament by hand

1. In Bambu Studio, slice with one filament (gray) at a 0.2 mm layer height, with a 0.2 mm first layer.
2. In the preview, drag the layer slider on the right to the swap layer. Right-click its **+** and choose **Add Pause**. Do not choose Change Filament, which is [meant for an AMS and may not pause](https://forum.bambulab.com/t/a1-without-ams-doesnt-pause-for-a-filament-swap/161563).
3. Slice again. In the preview, check that the pause sits just before the first raised layer.
4. When the printer pauses, unload gray and load red on its screen. Purge until the color runs clean, wipe the nozzle, then resume.

Use A1 firmware 01.08.01.00 or later. On 01.08.00.00, [unloading during a pause could freeze the screen](https://forum.bambulab.com/t/unload-load-filament-during-a-pause-problem/252702).
