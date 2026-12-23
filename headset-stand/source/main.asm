partdown 2
assembly "Sit-down headset stand" {
  use shell = part("shell.part")
  use cradle = part("cradle.part")
  use headset = part("headset.part")
  joint press_in = fixed(shell.foot, cradle.foot, same_way: true)
  joint rest = fixed(cradle.seat, headset.underside, same_way: true)
  // The cradle's six thin ribs crush against the shell
  fit grip = pinched(cradle, shell, by: 0.2)
  check no_collisions()
}
