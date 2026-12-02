// ============================================================
// ACID HELL — 单文件完整版（v5）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/acid-hell/ 下，与这份内容等价。
// ============================================================

setcpm(120/4)
//===ACID HELL===

//===DRUM===
const DRUM1=stack(
 s("bd").bank("tr707")
  .struct("x - x -")
  .orbit(1),
 s("sd").bank("tr707")
  .struct("- x - x")
  .delay(.2).room(.6)
  .orbit(1)
)
//===BASS===
const SUB1= stack(
  n("0 - 0 - 3 - 0 -").s("sine").scale("a1:minor")
  .fast(2)
  .release(.01)
  .duck(1).duckattack(.02).duckdepth(.6)
  .gain(1)
)
  
const b1=n("0 7 0 8 0 7 0 9")
const b2=n("0 7 0 8 12 7 0 9")
const b3=n("0 7 0 8 12 0 8 9")
const BASS1=cat(b1,b2,b1,b3).scale("a1:minor").s("sawtooth")
  .fast(1)
  .detune(18) 
  .lpf(220).lpq(14)
  .lpenv(6).lpd(.08)
  .shape(.7)
  .duck(1).duckattack(.02).duckdepth(.6)
  .gain(.2)
  .delay(.1).room(.3)
//===LEAD===
const ld1=n("0 7 0 8 7 0 9 0")
const ld2=n("0 3 0 8 7 0 9 0")
const ld3=n("0 3 0 14 12 0 6 7")
const LEAD1=cat(ld1,ld2,ld1,ld3).scale("a3:minor").s("supersaw")
  .fast(2)
  .duck(1).duckattack(.02).duckdepth(.6)
  .hpf(sine.range(1500,3000).slow(2))
  .adsr(".02:.1:.6:.6")
  .room(.6)
//===VOCAL===
const VOX1=stack(
  n("0 - 1 - 2").s("numbers").gain(.8)
  .delay(.2).room(.6)
  .fast(1)
)
const VOX2=stack(
  n("4 3 2 1").s("numbers").gain(.8)
  .delay(.2).room(.6)
  .fast(.5)
)

const VOX3 = s("numbers:9")
  .fit()          // 把人声采样对齐当前cycle时长
  .slice(8, "[2 - 2 - 1 - 3 - - 2 1]") // 切成8份，按这个序列乱序回放
  .cut(1)         // 防止切片重叠爆音（必加）
  .gain(.8).delay(.2).room(.6)
//===PAD===
const pad1=n("7@2 6#@2")
const pad2=n("5@2 4@2")
const pad3=n("8@2 9@2")
const PAD=stack(
  cat(pad1,pad2,pad1,pad3).s("gm_synth_strings_2").scale("a3:minor")
  .slow(1)
  .release(.8)
  .hpf(1500)
  .delay(.4).room(.8)
  .duck(1).duckattack(.02).duckdepth(.6)
  .gain(.4)
  
)
let pp1=n("7 - 7 -")
let pp2=n("7 7 7 [7!2]")
const P_PAD=stack(
  cat(pp1,pp1,pp1,pp2).s("gm_synth_strings_2").scale("a4:minor")
  .adsr(".01:.02:.5:.01")
  .fast(2)
  .release(.8)
  .hpf(2000)
  .delay(.4).room(.8)
  .duck(1).duckattack(.02).duckdepth(.6)
  .gain(.4)
  
)

//===LIVE===

$: arrange(
  [2,VOX1],
  [2,(BASS1)],
  [4,stack(SUB1,BASS1)],
  [8,stack(SUB1,BASS1,DRUM1,PAD,VOX1.rev())],
  [4,stack(SUB1,BASS1,DRUM1)],
  [4,stack(SUB1,BASS1,DRUM1,P_PAD)],
  [2,stack(PAD,VOX1.delay(.4))],
  [2,stack(VOX2.speed(sine.range(1,0.4).slow(4)))],
  [16,stack(SUB1,BASS1.s("z_sawtooth"),DRUM1,VOX3.delay(.8).gain(sine.range(.4,1).slow(2)),LEAD1)],
  [8,stack(SUB1,BASS1,DRUM1)]
).scope()
