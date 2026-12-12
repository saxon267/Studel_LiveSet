// ============================================================
// Live Template — PAD（pad.js）
// ------------------------------------------------------------
// v2 起 pad 正式入编：只取 p4（`[11 - <11 12> -]*4`），a3 小调弦乐，
// sustain/release 都是 .8，lpf 1500；p1–p3 留作现场替换素材。
// ============================================================

export const p1 = n(m('0 7 3 4'));
export const p2 = n(m('0 7 4 2'));
export const p3 = n(m('0 9 10 [12 11]'));
export const p4 = n(m('[11 - <11 12> -]*4'));

export const pad = cat(p4).s('gm_synth_strings_2').scale('a3:minor')
  .delay(.4).room(.6)
  .detune(1)
  .sustain(.8).release(.8)
  .lpf(1500)
  .duck(1).duckatt(.01).duckdepth(.8);
