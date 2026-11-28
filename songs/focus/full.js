// ============================================================
// 聚焦 Focus — 单文件完整版（用户原谱，未改动）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/focus/ 下，与这份等价，仅把 mini-notation
// 显式包成 m('...')、去掉 bell1 后面的 ._punchcard()（可视化归 live/）。
// 原谱的 .att()/.duckatt() 经核对是 attack/duckattack 的官方别名，保留。
// ============================================================

setcpm(120/4)
//===<聚焦>===
//===DRUM===

const drumset={
  kick1:(g)=> s("bd").bank("tr707").gain(g)
    .struct("x - x -")
    .orbit(1),
  snear1:(g)=> s("sd").bank("tr707").gain(g)
    .struct("- x - x"),
  hat1:(g)=> s("hh").bank("tr808").gain(g)
    .struct("x!8"),
  clap1:(g)=> s("cp").bank("tr808").gain(g)
    .struct("- - - x")
}
const bassset={
  bass1:(g)=> n("1").scale("a2:minor").s("supersaw").gain(g)
    .struct("x!4")
    .att(.02)
    .lpf(saw.range(800,2000).slow(2))
    .duck(1).duckatt(0.1).duckdepth(0.5)
}
const pluckset={
  pluck1:(g)=>n("1 - -6 - 2 - -6 2 ").scale("a4:minor").s("sawtooth").gain(g)
    .lpf(saw.range(1000,3000).slow(1))
    .room(.8)
    .delay(0.4)
}
const FxSet={
  fx1:(g)=> n("1 -3 - 2").s("gm_fx_sci_fi").scale("a3:minor")
    .fast(.5)
    .delay(.4)
    .release(0.8)
    .gain(g)
}
const BellSet={
  bell1:(g)=> n("[1 - 1 - 1 - 2 8]!2").s("gm_marimba").scale("a4:minor")
    .fast(.5)
    .room(.6)
    .gain(g)
}


$: stack(
  drumset.kick1(.1),
  drumset.snear1(0.2),
  drumset.hat1(0.2),
  drumset.clap1(0.1),
  bassset.bass1(0.1),
  pluckset.pluck1(0.15),
  FxSet.fx1(.5),
  BellSet.bell1(1)._punchcard()
)
