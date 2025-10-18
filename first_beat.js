//@title fucking around @by ctrl_freq

const dbank="tr909"


$: s("9000_hh!7 <hh [hh hh]>").gain(.56).sometimesBy(.1, x => x.ply("2 | ~") )

$: s("bd").struct("[1.1 0 1.12:2 <0!3 1.2:3>]").bank(dbank)._punchcard()

$: s("sd").bank(dbank).beat("4,15", 16)


