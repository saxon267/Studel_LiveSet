// ============================================================
// ACID HELL — LEAD（lead.js）
// ------------------------------------------------------------
// 主音：ld1/ld2/ld3 三个音型用 cat(ld1,ld2,ld1,ld3) 拼四段，a3 小调。
// supersaw + fast(2) 后密度翻倍，hpf 用正弦在 1500-3000 之间慢扫 2 循环，
// adsr(.02:.1:.6:.6) 让它有持续感；.duck(1) 跟底鼓咬合。
// ============================================================

export const ld1 = n(m('0 7 0 8 7 0 9 0'));
export const ld2 = n(m('0 3 0 8 7 0 9 0'));
export const ld3 = n(m('0 3 0 14 12 0 6 7'));

export const lead = cat(ld1, ld2, ld1, ld3).scale('a3:minor').s('supersaw')
  .fast(2)
  .duck(1).duckattack(.02).duckdepth(.6)
  .hpf(sine.range(1500, 3000).slow(2))
  .adsr('.02:.1:.6:.6')
  .room(.6);
