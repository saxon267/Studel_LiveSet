// ============================================================
// Death Close — DRUM（Drum）
// ------------------------------------------------------------
// 这组是无参工厂：调用写 Drum.drum1()，音量在 pattern 里没设，
// 三件鼓都挂 orbit(1)，和 Bass 的 duck(1) 对齐。
// RAW 模块里 mini-notation 要显式包 m('...')。
// ============================================================

export const Drum = {
  drum1: () => stack(
    s('bd').bank('tr707')
      .struct(m('x - x -'))
      .orbit(1),
    s('sd').bank('tr707')
      .struct(m('- x - x'))
      .orbit(1),
    s('hh').bank('tr808')
      .struct(m('x!7 [x!2]'))
      .velocity(m('[.7 .5 .8 .3]!2'))
      .orbit(1),
  ),
};
