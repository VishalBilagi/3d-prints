---
tags: [display, cars, f1]
---

# F1 car display stand

![Six small Formula 1 cars, each a different color, on an angular gray stand that sits on a dark shelf under a lamp's pull chain](f1-car-stand.png)

![The same stand without the cars, showing two crossed zigzag beams and six tilted car holders on thin posts](f1-car-stand-empty.png)

Holds six small Formula 1 cars of about 13 x 7 cm on two crossed beams. Each car tilts its nose down 25 to 34 degrees and turns 9 to 14 degrees to the left or right, so all six show their tops at eye level.

It is 22 cm wide, 18 cm deep and 23 cm tall, or about 25.5 cm tall with the cars on. It fits a shelf of 23 x 21 cm with 37 cm of room above, and stays under a pull chain that ends about 26 cm above the shelf. That chain height is an estimate from a photo.

## What fits

| Part of the car | Works with | Drawn as |
|---|---|---|
| Length | Up to about 130 mm | 130 mm |
| Width over the tires | About 45 to 70 mm | 70 mm |
| Front tires | About 17 mm across | 17 mm |
| Wheelbase | About 75 to 93 mm | 83 mm |

Real 1:43 cars, like the [Bburago six-packs](https://app.warehouserunner.com/costco/1601290-bburago-1-43-formula-die-cast-set-6pk), are about 13 cm long but only 5 cm wide. They fit too.

The front tires rest against a 3.5 mm lip, which stops the car from rolling off. Print one holder first and try a car on it.

## Files

| File | Print | What it is |
|---|---|---|
| `beam-tall.stl` | 1 | The beam that zigzags up to the top car |
| `beam-short.stl` | 1 | The beam that crosses it |
| `car-holder.stl` | 6 | Holder that a car stands on |
| `posts.stl` | 1 | All six posts, laid out on one bed |

- `assembled-preview.3mf`: the stand with six stand-in cars, only for looking at.
- `source/`: editable source for the [3D Builds page](https://claude.ai/artifact/LQ6GXA53MiPYUSvzwjJCiU). The sizes are the `param` lines at the top of each file. The `car_` files are the stand-in cars.

## Print settings

| Setting | Value |
|---|---|
| Material | PLA |
| Layer height | 0.2 mm, first layer 0.2 mm |
| Beams | 5 walls, 35% infill |
| Posts | 3 walls, 25% infill |
| Holders | 3 walls, 15% infill |
| Supports | None |
| Filament | About 240 g, one color, no swap |

Every file opens the right way up. Each beam is 241 mm long, so it needs a bed of its own. The six holders fit together on one bed, and the posts on another.

## Putting it together

1. Stand the tall beam up. Bring the short beam in from the side, under the top arm, and drop its slot over the slot in the tall beam.
2. The beams are marked with dots, like dice, on the sides that face the back. The posts have the same dots. Push each post into the socket with the same number of dots, with the post leaning toward the front.
3. Push a holder onto each post, with the lips at the low end.
4. Put the stand on the shelf about 2 cm back from the middle, so the noses don't stick out.

Small ribs crush a little to hold each joint. Add a drop of glue if one feels loose. Lift the stand by the tall beam, since that carries the short one with it.

## How it turned out

Not printed yet. In strength estimates with 350 g cars, the beams had at least 2.5 times the strength they need, and sagged less than 1 mm on a flat shelf over a year. In a simulation with 130 g cars, a bump of 6 N (about 600 g of push) slid the stand 2 cm and every car stayed on. A bump of 9 N knocked cars off, and pulling the top forward with 4 N tipped it over. If the shelf gets bumped, put some tacky putty under the feet and tires.
