// ============================================================
// Broken Glass — 单文件完整版（用户原谱，未改动）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/broken-glass/ 下，与这份等价，仅把 mini-notation
// 显式包成 m('...')、把 .scope()/._punchcard() 移到 live/ 入口。
// ============================================================

setcpm(120/4)
//===<Broken Glass>===
const rumbleKick = (beat)=> 
  stack(
  s("bd").bank("tr707").gain(0.8).struct(beat),
  note("c2").sound("sine").decay(0.4).lpf(120).gain(0.4).struct(beat),
  s("bd").room(0.7).roomsize(5).lpf(150).gain(0.3).duck(2).struct(beat)
)
const snear=(beat)=>s("sd").bank("tr707").struct(beat)
const hat=(beat)=>s("hh").bank("tr808").struct(beat)

const drumKit=stack(
  rumbleKick("x - x -"),
  snear("- x - x").orbit(1),
  hat("x!7 x*2")
)
//===PAD===
const pad=n("0 3 1 2").chord("<Am <G E>>")
  .voicing()
  .s("gm_pad_halo")
  .clip("4 3 2 1")
  .hpf(slider(2000))
  .delay(.4).room(.5).size(.8)
//===BASS===
let b1=n("[0 - 7 - 0 - 6 -]*4")//闪烁Bass
let b2=n("[[0 7][0 6] <0 7 4 7>]*4")
let b3=n("[[0 7][0 6] <7 14 4 5>]*4")
const bass=(...bs)=>cat(...bs).scale("a1:minor").s("supersaw")
  .lpf(1600)
//===PLUCK===
let pl1=n("0 7 0 0*2")
let pl2=n("0 0*2 0 0*2 0 0 7 0")
let pl3=n("[<0 0><7 14>]*2")
//使用...即可实现自动拓展的partern组
const pluck=(...plks)=> cat(...plks).scale("a3:minor").s("psaltery_pluck")
  .hpf(1800)
//===PLAYER===
$: bass(b1,b2,b1,b3).scope()
$: drumKit.gain(.2)
$: pad.gain(1.5)
$: pluck(pl1,pl2,pl1,pl3)._punchcard()
