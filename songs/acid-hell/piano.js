// ============================================================
// ACID HELL — 钢琴声部（piano.js）
// 新增于 2026-12-01：cat 拼接两句旋律，a4 小调
// 需要先加载钢琴采样：
//   await samples('https://cdn.jsdelivr.net/gh/felixroos/dough-samples@main/piano.json')
// ============================================================

const p1 = n("0 - 0 - 0 7 - 0");
const p2 = n("[5 4 7 0]*4");

export const piano = cat(p1, p2)
  .s("piano")
  .scale("a4:minor")
  .distort(.6)
  .delay(.4);
