// ============================================================
// Live Template — BASS（bass.js）
// ------------------------------------------------------------
// 主贝斯是 cat(b1, b2, b1, b4)：a2 小调 supersaw，adsr 短促、lpf 1500。
// b3/b5 暂时没进编曲，留作现场替换素材。
// ============================================================

export const sub = n(m('[0 - 0 -]*4')).scale('a1:minor').s('sine')
  .duck(1).duckatt(.01).duckdepth(.6);

export const b1 = n(m('0 0 7 0 9 4 3 0'));
export const b2 = n(m('[0 7 - 14 3 - 9 0]*2'));
export const b3 = n(m('[0 - 0 - 7 - 4 <5 6>]*2'));
export const b4 = n(m('[ 0 - 7 - <14 13 12 11> - 7 -]*4'));
export const b5 = n(m('[ 2 3 4 5 7 4 3 2]*2'));

export const bass = cat(b1, b2, b1, b4).scale('a2:minor')
  .s('supersaw')
  .adsr(m('.05:.05:0.1:.1'))
  .lpf(1500)
  .detune(1);
