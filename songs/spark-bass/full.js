// ============================================================
// Spark Bass — 单文件完整版（用户原谱，未改动）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/spark-bass/ 下，与这份等价，仅把 mini-notation
// 显式包成 m('...')、把贝斯上的 .scope() 移到 live/ 入口。
// ============================================================

setcpm(120/4)
//===DRUM===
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
//===NOTE SET===
let node_bass1=n("[0 7][0 6][0 5][0 8]")
let node_bass2=n("[9 - 7? - 0 - 14? -]*4")
//===BASS===
const sub= ()=>n("[0 - 0 -]*4").s("sine").scale("a1:minor").release(.5)
  .duck(1).duckatt(.02).duckdepth(.8)
const bass= (mnote1,mnote2)=>cat(mnote1,mnote2).s("supersaw").scale("a2:minor")
  .lpf(sine.range(1300,2500).slow(2)).lpq("<10 20 20 10>*8")
  .duck(1).duckatt(.02).duckdepth(.8)
  .delay(.4).room(.6)




//===PLAYER===
$: drumKit
$: sub()
$: bass(node_bass1,node_bass2).scope()
