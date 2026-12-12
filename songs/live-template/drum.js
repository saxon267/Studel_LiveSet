// ============================================================
// Live Template — DRUM（drum.js）
// ------------------------------------------------------------
// 三个节奏型单独存成变量，现场换 pattern 只改这三行。
// ============================================================

export const kick = m('x - x -');
export const snare = m('- x - x');
export const hat = m('x!7 x*2');

export const drumKit = stack(
  s('bd').bank('tr707').struct(kick).orbit(1),
  s('sd').bank('tr707').struct(snare).delay(.4).room(.6),
  s('hh').bank('tr808').struct(hat),
);
