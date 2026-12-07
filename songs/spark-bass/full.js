// ============================================================
// Spark Bass — 单文件完整版（v2）
// 整段粘进 https://strudel.cc ，Ctrl+Enter 即可播放。
// 分轨版在 songs/spark-bass/ 下，与这份内容等价。
// ============================================================

setcpm(120/4)
//===DRUM===
const rumbleKick = (beat)=> 
  stack(
  s("bd").bank("tr707").gain(0.8).struct(beat),
  note("c2").sound("sine").decay(0.4).lpf(120).gain(0.4).struct(beat),
  s("bd").room(0.7).roomsize(5).lpf(150).gain(0.3).struct(beat)
)
const snear=(beat)=>s("sd").bank("tr707").struct(beat)
const hat=(beat)=>s("hh").bank("tr808").struct(beat)

const drumKit=stack(
  rumbleKick("x - x -").orbit(1),
  snear("- x - x"),
  hat("x!7 x*2")
)
//===NOTE SET===
let node_bass1=n("[0 7][0 6][0 5][0 8]")
let node_bass2=n("[9 - 7? - 0 - 14? -]*4")
//===BASS===
const sub= ()=>n("[0 - 0 -]*4").s("sine").scale("a1:minor").release(.5)
  .duck(1).duckatt(.02).duckdepth(.8)
const bass= (mnote1,mnote2)=>cat(mnote1,mnote2).s("supersaw").scale("a1:minor")
  .lpf(sine.range(1300,2500).slow(2)).lpq("<10 20 20 10>*8")
  .duck(1).duckatt(.02).duckdepth(.8)
  .delay(.4).room(.6)
//===PAD===
let p1=n("0@2 7@2")
let p2=n("8@2 5 4")
let p3=n("8@2 12 4")
const pad=(p1,p2,p3)=>cat(p1,p2,p1,p3).s("gm_pad_metallic").scale("a3:minor")
  .duck(1).duckatt(.4).duckdepth(.8)
  .adsr(".4:.2:.8:.6")
  .hpf(2000)
  .delay(.4).room(.6).size(.8)
  .gain(.5)


//===TEST===
_$: drumKit
_$: sub()
_$: bass(node_bass1,node_bass2)
_$: pad(p1,p2,p3)
//===ARRANGE===

const ARR_1=arrange(
  [4,pad(p1,p2,p1)],
  [4,stack(pad(p1,p2,p3),sub())],
  [8,stack(pad(p1,p2,p3),sub(),drumKit)],
  [16,stack(sub(),bass(node_bass1,node_bass1),drumKit)],
  [16,stack(sub(),bass(node_bass1,node_bass1).fast(2).tremsync(4).tremdepth(.5),drumKit)],
  [16,stack(sub(),bass(node_bass1,node_bass2),drumKit)],
  [16,stack(pad(p2,p1,p3).scale("a4:minor"),sub(),bass(node_bass2,node_bass1),drumKit)],
  [16,stack(sub(),bass(node_bass1,node_bass1),drumKit)],
  [8,stack(pad(p1,p2,p3),sub(),drumKit)],
  [4,stack(pad(p1,p2,p3),sub())],
)

$: ARR_1.scope()
