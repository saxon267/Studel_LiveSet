// ============================================================
// Sonic Light（音速光线）— DRUM（drum.js）
// ------------------------------------------------------------
// 三个节奏型单独存变量，整套鼓挂在 orbit(1)，与两条贝斯的 duck(1) 对齐。
// ============================================================

export const k1 = m('x - x -');
export const s1 = m('- x - x');
export const h1 = m('x!7 x*2');

export const drumKit = stack(
  s('bd').bank('tr707').struct(k1),
  s('sd').bank('tr707').struct(s1),
  s('hh').bank('tr808').struct(h1),
).orbit(1);
