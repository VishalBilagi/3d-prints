partdown 2
assembly "Mini PC, switch and Pi stack" {
  use base = part("base.part")
  use middle = part("middle.part")
  use tray = part("tray.part")
  use switch = part("switch.part")
  use mini_pc = part("mini_pc.part")
  use router = assembly("router.asm")
  joint middle_lift = prismatic(base.base, middle.base, limit: 0..150, at: 0, same_way: true)
  joint tray_lift = prismatic(middle.base, tray.base, limit: 0..150, at: 0, same_way: true)
  joint switch_seat = fixed(base.base, switch.base, same_way: true)
  joint pc_seat = fixed(middle.base, mini_pc.base, same_way: true)
  joint router_seat = fixed(tray.router_seat, router.body.base, same_way: true)
}
