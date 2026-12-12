// ============================================================
// Live Template — 主工程（index.js）v2
// ------------------------------------------------------------
// 现场模板：六条 `$:` 声部直接 stack，没有 arrange。
// 每条轨道的音量挂 slider()，在 REPL 里能直接拖；pad 从 v2 起正式入编。
//
// `slider` 是 strudel.cc REPL 注入的 UI 函数，某些运行时（如 @strudel/web）
// 没有它，所以这里做了一层降级：没有滑杆就退回固定增益，声音不受影响。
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

// 有 slider 就用滑杆（0–2），没有就用固定值
const vol = (v) => (typeof slider === 'function' ? slider(v, 0, 2) : v);

export const song = stack(
  drumKit.gain(vol(1.156)),
  sub.gain(vol(1.172)),
  bass.delay(.2).room(.4).roomsize(2).gain(vol(0.204)),
  pad.gain(vol(0.524)),
  lead.fast(1).gain(vol(2)),
  pluck.gain(vol(1.024)),
);

export default song;
