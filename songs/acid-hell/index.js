// ============================================================
// ACID HELL — 主工程（index.js）v4
// ------------------------------------------------------------
// 7 组声部、10 段 arrange（总长 52 循环）：
//   鼓、sine 超低音、acid 贝斯、LEAD、VOX1、VOX2、PAD、P_PAD
// 在 strudel.cc 里通过 play() 引入：
//
//   $: await play('acid-hell')
// ============================================================

import { drum } from './drum.js';
import { subbass } from './subbass.js';
import { bass } from './bass.js';
import { lead } from './lead.js';
import { vox } from './vocal.js';
import { vox2 } from './vox2.js';
import { pad } from './pad.js';
import { ppad } from './ppad.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = arrange(
  [2, vox],
  [2, bass],
  [4, stack(subbass, bass)],
  [8, stack(subbass, bass, drum, pad, vox.rev())],
  [4, stack(subbass, bass, drum)],
  [4, stack(subbass, bass, drum, ppad)],
  [2, stack(pad, vox2.delay(.4))],
  [2, stack(vox2.speed(sine.range(1, 0.4).slow(4)))],
  [16, stack(subbass, bass, drum, vox.delay(.8), lead)],
  [8, stack(subbass, bass, drum)],
);

export default song;
