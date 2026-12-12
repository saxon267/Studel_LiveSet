// ============================================================
// Live Template — LEAD（lead.js）
// ------------------------------------------------------------
// v2 起 lead 用 cat(l1,l2,l1,l3)，音色在 piano / supersaw 之间逐拍切换，
// a2 小调；hpf 用 sine 在 1500–2500 之间慢扫（slow 2），lpq(12) 高共振。
// ============================================================

export const l1 = n(m('0 7 9 5 4 7 14 0'));
export const l2 = n(m('[0 7 3 4] <0 7 14 7>*4'));
export const l3 = n(m('0 7 3 14 0 7 0 14'));

export const lead = cat(l1, l2, l1, l3).s(m('<piano,supersaw>')).scale('a2:minor')
  .hpf(sine.range(1500, 2500).slow(2)).lpq(12)
  .delay(.4).room(.6);
