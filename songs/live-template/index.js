// ============================================================
// Live Template — 主工程（index.js）v2
// ------------------------------------------------------------
// 现场模板：六条 `$:` 声部直接 stack，没有 arrange。
// 每条轨道的音量都挂 slider()，在 REPL 里能直接拖（分轨版同样生效）。
// pad 从 v2 起正式入编。
//
// 在 strudel.cc 里通过 play() 引入：
//   $: await play('live-template')
// ============================================================

import { drumKit } from './drum.js';
import { sub, bass } from './bass.js';
import { pad } from './pad.js';
import { lead } from './lead.js';
import { pluck } from './pluck.js';

// 138 BPM in 4/4
setcpm(138 / 4);

export const song = stack(
  drumKit.gain(slider(1.156, 0, 2)),
  sub.gain(slider(1.172, 0, 2)),
  bass.delay(.2).room(.4).roomsize(2).gain(slider(0.204, 0, 2)),
  pad.gain(slider(0.524, 0, 2)),
  lead.fast(1).gain(slider(2, 0, 2)),
  pluck.gain(slider(1.024, 0, 2)),
);

export default song;
