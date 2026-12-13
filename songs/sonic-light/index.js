// ============================================================
// Sonic Light（音速光线）— 主工程（index.js）v2
// ------------------------------------------------------------
// 10 段 arrange，共 94 循环：
//   2+4+4+8+8+16+16+4+16+16
// 前 4 段是「逐层入场」：pad → pad+鼓 → +sub → +bass，
// 中段贝斯换句、pluck 单独露 4 循环，最后一段全声部叠加。
//
// 在 strudel.cc 里通过 play() 引入：
//   $: await play('sonic-light')
// 想要波形：$: (await play('sonic-light')).scope()
// ============================================================

import { drumKit } from './drum.js';
import { sub, b1, b2, b3, bass } from './bass.js';
import { p1, p2, pad } from './pad.js';
import { plk1, plk2, plk3, pluck } from './pluck.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = arrange(
  [2, pad(p1)],
  [4, stack(pad(p1), drumKit)],
  [4, stack(pad(p1), drumKit, sub)],
  [8, stack(pad(p1), drumKit, sub, bass(b1))],
  [8, stack(pad(p1, p2), drumKit, sub, bass(b1, b2))],
  [16, stack(drumKit, sub, bass(b1, b2, b1, b3))],
  [16, stack(drumKit, sub, bass(b1, b2, b1, b3), pluck(plk1))],
  [4, stack(pluck(plk1, plk2))],
  [16, stack(drumKit, sub, pad(p1, p2), pluck(plk1, plk2, plk1, plk3))],
  [16, stack(drumKit, sub, bass(b1, b2, b1, b3), pad(p1, p2), pluck(plk1, plk2, plk1, plk3))],
);

export default song;
