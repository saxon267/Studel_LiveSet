// ============================================================
// Live Template — 单文件完整版
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/live-template/ 下，与这份内容等价。
// 开头 initHydra() 是给 Hydra 视觉用的（本谱没有实际画面，只有最后一行注释）。
// ============================================================

await initHydra()
setcpm(138/4)
//===LIVE TEMPLATE===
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
let b3=n("[0 - 0 - 7 - 4 5]*2")
const bass=cat(b1).scale("a3:minor")
  .s("<z_sawtooth supersaw square saw>*8")
  .adsr(".05:.1:0:.4")
  .lpf(2500).lpq("<2 4 6 8 10 12 14 16>*8")
  .detune(1)
//===PAD===
let p1=n("0 7 3 4")
let p2=n("0 7 4 2")
const pad=cat(p1,p2).s("gm_synth_strings_2").scale("a3:minor")
  .delay(.4).room(.6)
  .detune(1)
  .duck(1).duckatt(.01).duckdepth(.8)
//===lead===
let l1=n("0 7 3 6 2 7 14 0")
let l2=n("[0 7 3 4] <0 7 14 7>*4")
let l3=n("0 7 3 14 0 7 0 14")
const lead=cat(l2).s("gm_lead_1_square").scale("a4:minor")
  .hpf(sine.range(1500,2500).slow(4)).lpq(12)
  .delay(.4).room(.6)

  
$: drumKit
$: sub
$: bass.gain(.2).delay(.2).room(.4).roomsize(2)
// $: pad.gain(.1)
$: lead.gain(.2).fast(2)
//===Vision===
// shape(H(b1)).out(o0)
