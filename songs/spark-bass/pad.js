// ============================================================
// Spark Bass — PAD（pad.js）
// ------------------------------------------------------------
// p1/p2/p3 是三句 pad 级数，pad(m1,m2,m3) 按 cat 拼成 4 段；
// gm_pad_metallic + 慢起音（adsr .4:.2:.8:.6）+ hpf 2000，只留高频金属感。
// ============================================================

export const p1 = n(m('0@2 7@2'));
export const p2 = n(m('8@2 5 4'));
export const p3 = n(m('8@2 12 4'));

export const pad = (m1, m2, m3) => cat(m1, m2, m1, m3).s('gm_pad_metallic').scale('a3:minor')
  .duck(1).duckatt(.4).duckdepth(.8)
  .adsr(m('.4:.2:.8:.6'))
  .hpf(2000)
  .delay(.4).room(.6).size(.8)
  .gain(.5);
