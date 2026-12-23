partdown 2
assembly "Pi 5 router" {
  use body = part("body.part")
  use pi_case = part("pi_case.part")
  use adapter = part("adapter.part")
  use lan_plug = part("lan_plug.part")
  use lid = part("lid.part")
  joint pi_seat = fixed(body.base, pi_case.base, same_way: true)
  joint adapter_seat = fixed(pi_case.base, adapter.base, same_way: true)
  joint lan_seat = fixed(pi_case.base, lan_plug.base, same_way: true)
  joint lid_seat = fixed(body.base, lid.base, same_way: true)
}
