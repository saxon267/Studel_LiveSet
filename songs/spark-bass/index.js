// ============================================================
// Spark Bass — 主工程（index.js）v2
// ------------------------------------------------------------
// 四组声部、10 段 arrange（总长 108 循环）：
//   鼓（rumbleKick + 军鼓 + 踩镲）、sine 超低音、supersaw 贝斯、金属 pad
// 第 5 段贝斯加 tremolo（tremsync(4) / tremdepth(.5)）做「火花」；
// 第 7 段 pad 升到 a4 小调，是全曲唯一的转调段。
//
// 在 strudel.cc 里通过 play() 引入：
//   $: await play('spark-bass')
// 想要波形：$: (await play('spark-bass')).scope()
// ============================================================

import { drumKit } from './drum.js';
import { node_bass1, node_bass2, sub, bass } from './bass.js';
import { p1, p2, p3, pad } from './pad.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = arrange(
  [4, pad(p1, p2, p1)],
  [4, stack(pad(p1, p2, p3), sub())],
  [8, stack(pad(p1, p2, p3), sub(), drumKit)],
  [16, stack(sub(), bass(node_bass1, node_bass1), drumKit)],
  [16, stack(sub(), bass(node_bass1, node_bass1).fast(2).tremsync(4).tremdepth(.5), drumKit)],
  [16, stack(sub(), bass(node_bass1, node_bass2), drumKit)],
  [16, stack(pad(p2, p1, p3).scale('a4:minor'), sub(), bass(node_bass2, node_bass1), drumKit)],
  [16, stack(sub(), bass(node_bass1, node_bass1), drumKit)],
  [8, stack(pad(p1, p2, p3), sub(), drumKit)],
  [4, stack(pad(p1, p2, p3), sub())],
);

export default song;
