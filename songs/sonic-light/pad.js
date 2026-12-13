// ============================================================
// Sonic Light（音速光线）— PAD（pad.js）
// ------------------------------------------------------------
// 工厂函数 `pad(...b)`：cat 拼接传入的段，a2 小调，gm_pad_sweep 快放两倍后
// 挂 delay/room 和 duck(1)。
// p1 是主句，p2（v2 新增）用于第 5 段起的展开。
// ============================================================

export const p1 = n(m('0 - 7 - <0 4 6 8>'));
export const p2 = n(m('[0 7][8 9][14 7][7 0]'));

export const pad = (...b) => cat(...b).scale('a2:minor').s('gm_pad_sweep').fast(2)
  .delay(.4).room(.6)
  .duck(1).duckattack(.01).duckdepth(.8);
