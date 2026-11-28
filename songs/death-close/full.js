// ============================================================
// Death Close — 单文件完整版（用户原谱，未改动）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/death-close/ 下，与这份等价，仅把 mini-notation
// 显式包成 m('...')、把 PLAYER 段的 .scope()/._pianoroll() 移到 live/ 入口。
// 原谱的 .att/.duckatt 经核对是 attack/duckattack 的官方别名，保留。
// ============================================================

setcpm(120/4)
//===<Death Close>===
//===DRUM===
const Drum={
  drum1: ()=> stack(
    s("bd").bank("tr707")
      .struct("x - x -")
      .orbit(1),
    s("sd").bank("tr707")
      .struct("- x - x")
      .orbit(1),
    s("hh").bank("tr808")
      .struct("x!7 [x!2]")
      .velocity("[.7 .5 .8 .3]!2")
      .orbit(1)
  )
}
//===BASS===
const Bass={
  subBass1:()=> stack(
    n("1 2 4@2").s("sine").scale("a1:minor")
      .duck(1).duckatt(0.1).duckdepth(.6)
  ),
  bass1:()=>stack(
    n("[1 8]*4 [2 9]*4").s("supersaw").scale("a2:minor")
      .duck(1).duckatt(0.1).duckdepth(.2)
      .release(.02)
      .fast(.5)
      .lpf(800)
  )
}
//===PLUCK===
const Pluck={
  pluck1:()=> n("1 2,<8 9>").s("sawtooth").scale("a4:minor")
    .lpf("1200 3000 800 3000" )
    .adsr(".01:.1:0:.01")
    .delay(.4)
    .room(.6)
}




//===PLAYER===
$: Drum.drum1().scope()
$: Bass.subBass1()
$: Bass.bass1()._pianoroll()
$: Pluck.pluck1()
