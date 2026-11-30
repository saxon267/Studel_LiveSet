// ============================================================
// Groove Sub — 单文件完整版（用户原谱，未改动）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/groove-sub/ 下，与这份等价，仅把 mini-notation
// 显式包成 m('...')、把 .o(1) 改成 .orbit(1)、把 .scope() 移到 live/ 入口。
// ============================================================

await samples('github:algorave-dave/samples')
await samples('github:sonidosingapura/blu-mar-ten/main/Vocals')
await samples('github:sonidosingapura/blu-mar-ten/main/Pads')
await samples('github:sonidosingapura/blu-mar-ten/main/FX')


const bass1a=n("0 7 0 2").scale("a2:minor").s("balafon_soft")
const bass1b=n("2 7 6 5").scale("a2:minor").s("balafon_soft")
const bass2a=n("[0 0] 7 0 [2 2]").scale("a2:minor").s("supersaw")
const bass2b=n("0 [0 7] - [7 -1]").scale("a2:minor").s("supersaw")
const subbass=n("[0 - 0 -]*4").scale("a1:minor").s("sine")

const drum1a=stack(
  s("bd - bd -").bank("tr707"),
  s("- sd - sd").bank("tr707"),
  s("hh!7 [hh!2]").bank("tr808")
    .velocity("[.7,.3,.8,.4]*2")
)
const pluck=n("- 7 - 7").s("glockenspiel").cut(1).scale("a3:minor").gain(2).delay(.4).room(.8)
// $: cat(bass1a,bass1b)
$: subbass.duck(1).duckatt(0.02).duckdepth(.5)
$: cat(bass2a,bass2b).lpf(1600).distort(0.5).duckattack(.02).duckdepth(.5).delay(.2).room(.3).scope().gain(.4)
// $: s("bmt_19_pad").cut(1).struct("x!7 [x!2]").gain(.3).duck(1).duckattack(.05)
$: drum1a.o(1)
$: pluck
