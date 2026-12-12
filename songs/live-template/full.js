// ============================================================
// Live Template — 单文件完整版（v2）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/live-template/ 下，与这份内容等价。
// 开头 initHydra() 是给 Hydra 视觉用的（本谱只有最后一行注释）。
// ============================================================

await initHydra()
setcpm(138/4)
//===LIVE TEMPLATE===
//===DRUM===
let kick="x - x -"
let snare="- x - x"
let hat="x!7 x*2"

const drumKit=stack(
  s("bd").bank("tr707").struct(kick).orbit(1),
  s("sd").bank("tr707").struct(snare).delay(.4).room(.6),
  s("hh").bank("tr808").struct(hat),
)
//===BASS===
const sub=n("[0 - 0 -]*4").scale("a1:minor").s("sine")
  .duck(1).duckatt(.01).duckdepth(.6)

let b1=n("0 0 7 0 9 4 3 0")
let b2=n("[0 7 - 14 3 - 9 0]*2")
let b3=n("[0 - 0 - 7 - 4 <5 6>]*2")
let b4=n("[ 0 - 7 - <14 13 12 11> - 7 -]*4")
let b5=n("[ 2 3 4 5 7 4 3 2]*2")
const bass=cat(b1,b2,b1,b4).scale("a2:minor")
  .s("supersaw")
  .adsr(".05:.05:0.1:.1")
  .lpf(1500)
  .detune(1)
//===PAD===
let p1=n("0 7 3 4")
let p2=n("0 7 4 2")
let p3=n("0 9 10 [12 11]")
let p4=n("[11 - <11 12> -]*4")
const pad=cat(p4).s("gm_synth_strings_2").scale("a3:minor")
  .delay(.4).room(.6)
  .detune(1)
  .sustain(.8).release(.8)
  .lpf(1500)
  .duck(1).duckatt(.01).duckdepth(.8)
//===lead===
let l1=n("0 7 9 5 4 7 14 0")
let l2=n("[0 7 3 4] <0 7 14 7>*4")
let l3=n("0 7 3 14 0 7 0 14")
const lead=cat(l1,l2,l1,l3).s("<piano,supersaw>").scale("a2:minor")
  .hpf(sine.range(1500,2500).slow(2)).lpq(12)
  .delay(.4).room(.6)
//===PLUCK===
let plk1=n("7 - 7 - 7 [14 7] - 7")
const pluck=cat(plk1).scale("a3:minor").s("psaltery_pluck")
  .delay(.4).room(.6)
  .hpf(2000)


$: drumKit.gain(slider(1.156,0,2))
$: sub.gain(slider(1.172,0,2))
$: bass.delay(.2).room(.4).roomsize(2).gain(slider(0.204,0,2))
$: pad.gain(slider(0.524,0,2))
$: lead.fast(1).gain(slider(2,0,2))
$: pluck.gain(slider(1.024,0,2))
//===Vision===
// shape(H(b1)).out(o0)
