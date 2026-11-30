// ============================================================
// Groove Sub — 主工程（index.js）
// ------------------------------------------------------------
// 原谱没有 setcpm，走 strudel 默认 30 cpm（= 120 BPM in 4/4），这里显式写出，等价。
// 四个 samples 包在 samples.js 里顶层 await 加载。
//
//   $: await play('groove-sub')
//
// 想要波形：$: (await play('groove-sub')).scope()
// ============================================================

import './samples.js';
import { drum1a } from './drum.js';
import { bass1a, bass1b, bass2a, bass2b, subbass } from './bass.js';
import { pluck } from './pluck.js';

// 120 BPM in 4/4（原谱未写 setcpm，默认就是 30 cpm）
setcpm(120 / 4);

export const song = stack(
  // 律动 subbass：点-空-点-空，被第 1 路底鼓 duck
  subbass.duck(1).duckatt(0.02).duckdepth(.5),
  // supersaw 贝斯：两段 cat 串起来，滤波 + 失真 + 延迟 + 房间
  cat(bass2a, bass2b).lpf(1600).distort(0.5).duckattack(0.02).duckdepth(.5).delay(.2).room(.3).gain(.4),
  // 鼓组：orbit 1（原谱写的 .o(1)）
  drum1a.orbit(1),
  // 钟琴点句
  pluck,
  // 原谱里 bass1a/bass1b 的 cat 是注释掉的，想启用就打开下一行
  // cat(bass1a, bass1b),
);

export default song;
