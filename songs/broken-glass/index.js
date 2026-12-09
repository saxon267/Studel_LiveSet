// ============================================================
// Broken Glass — 主工程（index.js）
// ------------------------------------------------------------
// 四组声部并行：
//   鼓（rumbleKick + 军鼓 + 踩镲）、和弦 pad、闪烁贝斯、碎玻璃 pluck。
// 在 strudel.cc 里通过 play() 引入：
//
//   $: await play('broken-glass')
//
// 想要波形：$: (await play('broken-glass')).scope()
// ============================================================

import { drumKit } from './drum.js';
import { pad } from './pad.js';
import { b1, b2, b3, bass } from './bass.js';
import { pl1, pl2, pl3, pluck } from './pluck.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = stack(
  bass(b1, b2, b1, b3),
  drumKit.gain(.2),
  pad.gain(1.5),
  pluck(pl1, pl2, pl1, pl3),
);

export default song;
