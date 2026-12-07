// ============================================================
// ACID HELL — 主工程（index.js）v5
// ------------------------------------------------------------
// 8 组声部、10 段 arrange（总长 52 循环）：
//   鼓、sine 超低音、acid 贝斯、LEAD、VOX1、VOX2、VOX3、PAD、P_PAD
// 第 9 段（16 循环）是唯一用 VOX3 切片 + z_sawtooth 贝斯的高潮。
//
// 在 strudel.cc 里通过 play() 引入：
//   $: await play('acid-hell')
// 想要波形：$: (await play('acid-hell')).scope()
// ============================================================

import { drum } from './drum.js';
import { subbass } from './subbass.js';
import { bass } from './bass.js';
import { lead } from './lead.js';
import { vox, vox2, vox3 } from './vocal.js';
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
  [2, stack(pad, vox.delay(.4))],
  [2, stack(vox2.speed(sine.range(1, 0.4).slow(4)))],
  [16, stack(
    subbass,
    bass.s('z_sawtooth'),
    drum,
    vox3.delay(.8).gain(sine.range(.4, 1).slow(2)),
    lead,
  )],
  [8, stack(subbass, bass, drum)],
);

export default song;
