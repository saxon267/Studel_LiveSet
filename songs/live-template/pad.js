// ============================================================
// Live Template — PAD（pad.js）
// ------------------------------------------------------------
// p1/p2 两句级数，cat 拼接；detune(1) 让 gm_synth_strings_2 更宽。
// 原谱里这条是注释掉的（$: pad 未启用），这里单独导出备用。
// ============================================================

export const p1 = n(m('0 7 3 4'));
export const p2 = n(m('0 7 4 2'));

export const pad = cat(p1, p2).s('gm_synth_strings_2').scale('a3:minor')
  .delay(.4).room(.6)
  .detune(1)
  .duck(1).duckatt(.01).duckdepth(.8);
