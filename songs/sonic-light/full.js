// ============================================================
// Sonic Light（音速光线）— 单文件完整版（v2）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/sonic-light/ 下，与这份内容等价。
// ============================================================

setcpm(120/4)

//===<音速光线>===
//===Drum===
let k1="x - x -"
let s1="- x - x"
let h1="x!7 x*2"

const drumKit=stack(
  s("bd").bank("tr707").struct(k1),
  s("sd").bank("tr707").struct(s1),
  s("hh").bank("tr808").struct(h1),
).orbit(1)
//===Bass==
const sub=n("[0 - 0 -]*4").s("sine").scale("a1:minor")
  .duck(1).duckattack(.01).duckdepth(.8)

let b1=n("0 - 0 - [0 7] - 14")
let b2=n("0 - 0 - 0  7 - 12")
let b3=n("[0 - 7 - 14 - <7 6 5 4> -]*2")

const bass=(...b)=>cat(...b).scale("a2:minor").s("supersaw").fast(2)
  .lpf(sine.range(400,1600).slow(4)).lpq("<2 4 6 12>*2")
  .detune(1)
  .delay(.2).room(.2)
  .gain(sine.range(.4,1.5).slow(4))
  
//===PAD===
let p1=n("0 - 7 - <0 4 6 8>")
let p2=n("[0 7][8 9][14 7][7 0]")
const pad=(...b)=>cat(...b).scale("a2:minor").s("gm_pad_sweep").fast(2)
  .delay(.4).room(.6)
  .duck(1).duckattack(.01).duckdepth(.8)
//===Pluck===
let plk1=n("[0 0 0 7] <8 9 10 11>*4")
let plk2=n("14 7 11 3")
let plk3=n("14 13 12 11 10 7 5 3")
const pluck=(...b)=>cat(...b).scale("a3:minor").s("sawtooth").fast(2)
  .adsr(".05:.1:.01:.2")
  .hpf(1400)
  .delay(.4).room(.6)

//===Live===
// $: drumKit.gain(slider(1.526,0,2))
// $: sub.gain(slider(1.59,0,2))
// $: bass(b1,b2,b1,b3).gain(sine.range(.4,1.5).slow(4))
// $: pad(p1,p2).gain(slider(0.878))
// $: pluck(plk1,plk2,plk1,plk3).gain(slider(0.798,0,2))

//===ARRANGE===
const arr=arrange(
  [2,pad(p1)],
  [4,stack(pad(p1),drumKit)],
  [4,stack(pad(p1),drumKit,sub)],
  [8,stack(pad(p1),drumKit,sub,bass(b1))],
  [8,stack(pad(p1,p2),drumKit,sub,bass(b1,b2))],
  [16,stack(drumKit,sub,bass(b1,b2,b1,b3))],
  [16,stack(drumKit,sub,bass(b1,b2,b1,b3),pluck(plk1))],
  [4,stack(pluck(plk1,plk2))],
  [16,stack(drumKit,sub,pad(p1,p2),pluck(plk1,plk2,plk1,plk3))],
  [16,stack(drumKit,sub,bass(b1,b2,b1,b3),pad(p1,p2),pluck(plk1,plk2,plk1,plk3))],
)

$: arr.scope()
