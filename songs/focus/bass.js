// ============================================================
// 聚焦 Focus — BASS（bassset）
// ------------------------------------------------------------
// 原谱的 .att()、.duck()/.duckatt()/.duckdepth() 都是官方别名：
//   att      = attack 的 synonyms
//   duck     = duckorbit 的 synonyms
//   duckatt  = duckattack 的 synonyms（也写作 datt）
// 所以这里保留用户原写法，行为与 .attack() / .duckorbit() 完全一致。
// ============================================================

export const bassset = {
  bass1: (g) => n(m('1')).scale('a2:minor').s('supersaw').gain(g)
    .struct(m('x!4'))
    .att(.02)
    .lpf(saw.range(800, 2000).slow(2))
    .duck(1).duckatt(0.1).duckdepth(0.5),
};
