// ============================================================
// Live Template — BASS（bass.js）
// ------------------------------------------------------------
// sub 是 sine 超低音，duck 压得很浅（.6）给底鼓让位；
// bass 用 cat(b1) 起头，音色每拍在 z_sawtooth / supersaw / square / saw 之间换，
// lpq 用 <2 4 6 8 10 12 14 16>*8 逐步抬高共振，做「开滤波器」的走向。
// ============================================================

export const sub = n(m('[0 - 0 -]*4')).scale('a1:minor').s('sine')
  .duck(1).duckatt(.01).duckdepth(.6);

export const b1 = n(m('0 0 7 0 9 4 3 0'));
export const b2 = n(m('[0 7 - 14 3 - 9 0]*2'));
export const b3 = n(m('[0 - 0 - 7 - 4 5]*2'));

export const bass = cat(b1).scale('a3:minor')
  .s(m('<z_sawtooth supersaw square saw>*8'))
  .adsr(m('.05:.1:0:.4'))
  .lpf(2500).lpq(m('<2 4 6 8 10 12 14 16>*8'))
  .detune(1);
