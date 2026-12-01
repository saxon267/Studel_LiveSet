// ============================================================
// ACID HELL — 主工程（index.js）
// ------------------------------------------------------------
// 三组声部并行，没有 arrange：
//   鼓（bd + sd）、sine 超低音、acid 贝斯。
// 在 strudel.cc 里通过 play() 引入：
//
//   $: await play('acid-hell')
//
// 想要波形：$: (await play('acid-hell')).scope()
// ============================================================

import { drum } from './drum.js';
import { subbass } from './subbass.js';
import { acidBass } from './bass.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = stack(
  drum,
  subbass,
  acidBass,
);

export default song;
