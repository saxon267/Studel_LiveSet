// ============================================================
// Spark Bass — 主工程（index.js）
// ------------------------------------------------------------
// 三组声部并行：
//   鼓（rumbleKick + 军鼓 + 踩镲）、sine 超低音、supersaw 贝斯。
// 在 strudel.cc 里通过 play() 引入：
//
//   $: await play('spark-bass')
//
// 想要波形：$: (await play('spark-bass')).scope()
// ============================================================

import { drumKit } from './drum.js';
import { node_bass1, node_bass2, sub, bass } from './bass.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = stack(
  drumKit,
  sub(),
  bass(node_bass1, node_bass2),
);

export default song;
