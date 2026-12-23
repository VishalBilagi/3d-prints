---
tags: [display, cars, f1]
---

# F1 car display stand, version 2

![Six small Formula 1 cars, each a different color, that seem to float on thin posts above an angular gray stand, on a dark shelf under a lamp's pull chain](f1-car-stand-v2.png)

![One car seen from below, with three holes in its floor. Under it are the small clip, the screw, and the thin post that the clip pushes onto](how-a-car-mounts.png)

![The stand without the cars, showing two crossed zigzag beams and six thin posts with a small clip on each](f1-car-stand-v2-empty.png)

Holds six Bburago 1:43 Formula 1 cars by the screw hole in the floor. A small clip screws under each car and pushes onto a thin post, and the car hides the clip when you look at it from the front. In [version 1](../f1-car-stand/), the cars stand on X-shaped holders instead.

Each car tilts its nose down 25 to 34 degrees and turns 9 to 14 degrees to the left or right. The stand is 21 cm wide, 14 cm deep and 21 cm tall. With the cars on, it is 18 cm deep and 25.5 cm tall.

## What fits

| Part of the car | Size | Where it comes from |
|---|---|---|
| Length and width | 127 x 48 mm | [Costco six-pack listing](https://app.warehouserunner.com/costco/1601290-bburago-1-43-formula-die-cast-set-6pk) |
| Base screw | M2.5 x 6 mm | [Two](https://www.printables.com/model/1191583-bburago-143-f1-diecast-stand-front-profile) [makers](https://www.printables.com/model/1004379-bburago-143-formula-one-car-mount) of stands for these cars |
| Screw holes | Three in a row, about 9.4 mm apart | Measured from a photo, so give or take 0.5 mm |

The clip has a slot instead of a hole, so its screw can go into any of the three holes. Print one clip first and try it on a car.

## Files

| File | Print | What it is |
|---|---|---|
| `beam-tall.stl` | 1 | The beam that zigzags up to the top car, same as in version 1 |
| `beam-short.stl` | 1 | The beam that crosses it, same as in version 1 |
| `posts.stl` | 1 | All six posts, laid out on one bed |
| `car-clip.stl` | 6 | Clip that screws under a car |

- `assembled-preview.3mf`: the stand with six stand-in cars, only for looking at.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/Qanb3dUpeD2ebpkE1fHBUT). The sizes are the `param` lines at the top of each file. The `car_` files are the stand-in cars.

## Print settings

| Setting | Value |
|---|---|
| Material | PLA |
| Layer height | 0.2 mm, first layer 0.2 mm |
| Beams | 5 walls, 35% infill |
| Posts | 5 walls, 100% infill |
| Clips | 4 walls, 40% infill |
| Supports | None |
| Filament | About 196 g, one color, no swap |

Every file opens the right way up. Each beam is 241 mm long, so it needs a bed of its own. The posts and clips fit together on a third.

## Putting it together

1. Hold a clip against the car's floor, with its narrow side between the raised labels. Put the car's own screw, or an M2.5 x 6 mm one, up through the slot and into the hole that the car's screw came out of.
2. Slide the clip until its middle sits under the middle hole, then tighten the screw gently.
3. Stand the tall beam up. Bring the short beam in from the side, under the top arm, and drop its slot over the slot in the tall beam.
4. The beams are marked with dots, like dice, on the sides that face the back. The posts have the same dots. Push each post into the socket with the same number of dots, with the post leaning toward the front.
5. Push each car down onto a post until the clip rests on the post's shoulders.
6. Put the stand on the shelf about 2 cm back from the middle, so the noses don't stick out.

Small ribs crush a little to hold each joint. Add a drop of glue in the sockets if a post feels loose, but leave the clips unglued so the cars come off. Lift the stand by the tall beam, since that carries the short one with it.

## How it turned out

Not printed yet. In strength estimates with 350 g cars, the beams had at least 2.5 times the strength they need. A post held a 1 kg knock with a margin of about 2, but only when printed solid. In a simulation with 110 g cars, a bump of 7.5 N (about 750 g of push) slid the stand and every car stayed on. A bump of 9 N knocked one off, and pulling the top forward with 3.2 N tipped the stand over. If the shelf gets bumped, put some tacky putty under the feet.
