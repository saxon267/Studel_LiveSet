// ============================================================
// Live Template — LEAD（lead.js）
// ------------------------------------------------------------
// 用 l2 起头：方波 GM 主音，hpf 用 sine 在 1500–2500 慢扫，
// lpq(12) 保持高共振。原谱 `$: lead.gain(.2).fast(2)`，在 index 里应用。
// ============================================================

export const l1 = n(m('0 7 3 6 2 7 14 0'));
export const l2 = n(m('[0 7 3 4] <0 7 14 7>*4'));
export const l3 = n(m('0 7 3 14 0 7 0 14'));

export const lead = cat(l2).s('gm_lead_1_square').scale('a4:minor')
  .hpf(sine.range(1500, 2500).slow(4)).lpq(12)
  .delay(.4).room(.6);
