// ============================================================
// Sonic Light（音速光线）— 主工程（index.js）
// ------------------------------------------------------------
// 现场模板式结构：五条 `$:` 声部直接 stack，没有 arrange。
//   drumKit / sub / bass(b1,b2,b1,b3) / pad(p1) / pluck(plk1,plk2,plk1,plk3)
// 贝斯音量由 sine 信号缓慢呼吸；其余四轨挂 slider()，REPL 里可直接拖。
//
// `slider` 是 strudel.cc REPL 注入的 UI 函数，别的运行时可能没有，
// 这里做了降级：没有滑杆就退回固定值，声音不受影响。
//
// 在 strudel.cc 里通过 play() 引入：
//   $: await play('sonic-light')
// ============================================================

import { drumKit } from './drum.js';
import { sub, b1, b2, b3, bass } from './bass.js';
import { p1, pad } from './pad.js';
import { plk1, plk2, plk3, pluck } from './pluck.js';

// 120 BPM in 4/4
setcpm(120 / 4);

const vol = (v, min = 0, max = 2) => (typeof slider === 'function' ? slider(v, min, max) : v);
const vol1 = (v) => (typeof slider === 'function' ? slider(v) : v);

export const song = stack(
  drumKit.gain(vol(1.526)),
  sub.gain(vol(1.59)),
  bass(b1, b2, b1, b3).gain(sine.range(.4, 1.5).slow(4)),
  pad(p1).gain(vol1(0.878)),
  pluck(plk1, plk2, plk1, plk3).gain(vol(0.798)),
);

export default song;
