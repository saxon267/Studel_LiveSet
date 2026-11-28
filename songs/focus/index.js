// ============================================================
// 聚焦 Focus — 主工程（index.js）
// ------------------------------------------------------------
// 没有 arrange，八条声部从头到尾一起走。
// 在 strudel.cc 里通过 play() 引入：
//
//   $: await play('focus')
//
// 想要鼓点图：$: (await play('focus'))._punchcard()
// ============================================================

import { drumset } from './drum.js';
import { bassset } from './bass.js';
import { pluckset } from './pluck.js';
import { fxset } from './fx.js';
import { bellset } from './bell.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = stack(
  drumset.kick1(.1),
  drumset.snear1(.2),
  drumset.hat1(.2),
  drumset.clap1(.1),
  bassset.bass1(.1),
  pluckset.pluck1(.15),
  fxset.fx1(.5),
  bellset.bell1(1),
);

export default song;
