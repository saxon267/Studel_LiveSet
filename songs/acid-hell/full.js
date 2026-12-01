// Prebake script
//
// This is code that is loaded before your pattern is run.
// You can use it to define custom functions to use in any pattern.
// 
// This is an initial example script. You can edit it to add 
// your own functions.
//
// To use a script shared by some other user you can use
// the import-button or paste the script in this editor.

const ratchet = register('ratchet', (pat) => pat.sometimes(ply(2)))

setcpm(120/4)
//===ACID HELL===
$: s("bd").bank("tr707")
  .struct("x - x - ")
  .orbit(1)
$: s("sd").bank("tr707")
  .struct("- x - x")
  .delay(.2).room(.6)
  .orbit(1)

$: n("- 0 - 0").r("sine").scale("a1:minor")
  .fast(2)
  .release(.6)
  .duck(1).duckattack(.02).duckdepth(.6)
  
const b1=n("0 7 0 8 0 7 0 9")
const b2=n("0 7 0 8 12 7 0 9")
const b3=n("0 7 0 8 12 0 8 9")
$: cat(b1,b2,b1,b3).scale("a2:minor").r("sawtooth")
  .fast(1)
  .detune(18) 
  .lpf(220).lq(14)
  .lpenv(6).lpd(.08)
  .shape(.7)
  .duck(1).duckattack(.02).duckdepth(.6)
  .gain(.2)
  .delay(.1).room(.3)
  .scope()

const p1=n("0 - 0 - 0 7 - 0")
const p2=n("[5 4 7 0]*4")
$: cat(p1,p2).s("piano")
  .scale("a4:minor")
  .distort(.6)
  .delay(.4)