// ============================================================
// ACID HELL — 单文件完整版（用户原谱，未改动）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/acid-hell/ 下，与这份等价，仅把 mini-notation
// 显式包成 m('...')、把贝斯上的 .scope() 移到 live/ 入口。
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
  n("- 0 - 0 - 3 - 0").s("sine").scale("a1:minor")
  .fast(1)
  .release(.6)
  .duck(1).duckattack(.02).duckdepth(.6)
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
  .scope()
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
//===LIVE===

$: arrange(
  [2,VOX1],
  [2,SUB1],
  [4,stack(SUB1,BASS1)],
  [8,stack(SUB1,BASS1,DRUM1)],
  [8,stack(SUB1,BASS1,DRUM1,VOX1)],
  [4,stack(SUB1,BASS1)],
  [16,stack(SUB1,BASS1,DRUM1,VOX1,LEAD1)],
  [8,stack(SUB1,BASS1,DRUM1)]
)
