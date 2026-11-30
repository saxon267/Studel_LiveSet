// ============================================================
// Groove Sub — BASS（bass.js）
// ------------------------------------------------------------
// 这根 subbass 是这首的进步点：`[0 - 0 -]*4` 出「点-空-点-空」的律动，
// 再挂 duck(1) 让底鼓一响就压下去，形成呼吸感。
// bass1a/1b 用 balafon_soft 铺和声（原谱里被注释掉，保留可启用），
// bass2a/2b 用 supersaw，在 index.js 里用 cat() 串成一条。
// ============================================================

export const bass1a = n(m('0 7 0 2')).scale('a2:minor').s('balafon_soft');
export const bass1b = n(m('2 7 6 5')).scale('a2:minor').s('balafon_soft');

export const bass2a = n(m('[0 0] 7 0 [2 2]')).scale('a2:minor').s('supersaw');
export const bass2b = n(m('0 [0 7] - [7 -1]')).scale('a2:minor').s('supersaw');

export const subbass = n(m('[0 - 0 -]*4')).scale('a1:minor').s('sine');
