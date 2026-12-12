// ============================================================
// Live Template — 主工程（index.js）
// ------------------------------------------------------------
// 现场模板：四条 `$:` 声部直接 stack，没有 arrange。
// 鼓 / sub / bass / lead 常驻；pad 在原谱里是注释掉的，这里单独导出备用。
//
// 在 strudel.cc 里通过 play() 引入：
//   $: await play('live-template')
// ============================================================

import { drumKit } from './drum.js';
import { sub, bass } from './bass.js';
import { lead } from './lead.js';

// 138 BPM in 4/4
setcpm(138 / 4);

export const song = stack(
  drumKit,
  sub,
  bass.gain(.2).delay(.2).room(.4).roomsize(2),
  lead.gain(.2).fast(2),
);

// 原谱 `// $: pad.gain(.1)` 是注释掉的；想加进来就
// `$: stack((await play('live-template')), pad(PAD))` 这样手动叠
export { pad } from './pad.js';
export default song;
