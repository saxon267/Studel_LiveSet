// ============================================================
// ACID HELL — 钢琴声部（piano.js，v5 起不在 arrange 里）
// 需要先加载钢琴采样：
//   await samples('https://cdn.jsdelivr.net/gh/felixroos/dough-samples@main/piano.json')
// ============================================================

const p1 = n(m('0 - 0 - 0 7 - 0'));
const p2 = n(m('[5 4 7 0]*4'));

export const piano = cat(p1, p2)
  .s('piano')
  .scale('a4:minor')
  .distort(.6)
  .delay(.4);
