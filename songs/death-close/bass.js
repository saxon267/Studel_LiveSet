// ============================================================
// Death Close — BASS（Bass）
// ------------------------------------------------------------
// 两条贝斯：subBass1 用 sine 走 a1 超低音（1 2 4@2），
// bass1 用 supersaw 走 a2（[1 8]*4 [2 9]*4），fast(.5) 慢一半。
// 两条都挂 .duck(1) 给第 1 路鼓让位；.duckatt 是 duckattack 的官方别名。
// ============================================================

export const Bass = {
  subBass1: () => stack(
    n(m('1 2 4@2')).s('sine').scale('a1:minor')
      .duck(1).duckatt(0.1).duckdepth(.6),
  ),
  bass1: () => stack(
    n(m('[1 8]*4 [2 9]*4')).s('supersaw').scale('a2:minor')
      .duck(1).duckatt(0.1).duckdepth(.2)
      .release(.02)
      .fast(.5)
      .lpf(800),
  ),
};
