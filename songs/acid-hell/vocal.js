// ============================================================
// ACID HELL — VOCAL（vocal.js）
// ------------------------------------------------------------
// VOX1 / VOX2：`numbers` 音色念数字，当采样人声用。
// VOX3：把 `numbers:9` 按 cycle 长度 fit 后切成 8 份，按 slice 序列乱序回放；
//       `cut(1)` 必加，否则切片重叠会爆音。
// ============================================================

export const vox = n(m('0 - 1 - 2')).s('numbers').gain(.8)
  .delay(.2).room(.6)
  .fast(1);

export const vox2 = n(m('4 3 2 1')).s('numbers').gain(.8)
  .delay(.2).room(.6)
  .fast(.5);

export const vox3 = s('numbers:9')
  .fit()                                   // 把采样对齐当前 cycle 时长
  .slice(8, m('[2 - 2 - 1 - 3 - - 2 1]'))  // 切成 8 份，按这个序列乱序回放
  .cut(1)                                  // 防止切片重叠爆音（必加）
  .gain(.8).delay(.2).room(.6);
