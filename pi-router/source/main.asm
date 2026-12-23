partdown 2
assembly "Pi 5 router enclosure" {
  use body = part("body.part")
  use pi_case = part("pi_case.part")
  use adapter = part("adapter.part")
  use cable_end = part("cable_end.part")
  use lid = part("lid.part")
  joint pi_seat = fixed(body.base, pi_case.base, same_way: true)
  joint adapter_seat = fixed(body.base, adapter.base, same_way: true)
  joint cable_seat = fixed(body.base, cable_end.base, same_way: true)
  joint lid_lift = prismatic(body.base, lid.base, limit: 0..80, at: 0, same_way: true)
}
