// ============================================================
// Death Close — 主工程（index.js）
// ------------------------------------------------------------
// 没有 arrange，四组声部从头到尾一起走。
// 在 strudel.cc 里通过 play() 引入：
//
//   $: await play('death-close')
//
// 想要音高图：$: (await play('death-close'))._pianoroll()
// ============================================================

import { Drum } from './drum.js';
import { Bass } from './bass.js';
import { Pluck } from './pluck.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = stack(
  Drum.drum1(),
  Bass.subBass1(),
  Bass.bass1(),
  Pluck.pluck1(),
);

export default song;
