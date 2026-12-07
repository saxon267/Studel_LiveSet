// ============================================================
// ACID HELL — ACID BASS（bass.js）
// ------------------------------------------------------------
// b1 = 0 7 0 8 0 7 0 9
// b2 = 0 7 0 8 12 7 0 9
// b3 = 0 7 0 8 12 0 8 9
// cat(b1,b2,b1,b3) 串成四小节，a1 小调（v4 从 a2 降下来，与超低音同八度）。
// 音色：sawtooth + detune(18) → lpf(220) + lpq(14) → lpenv(6)/lpd(.08) + shape(.7)。
// ============================================================

export const b1 = n(m('0 7 0 8 0 7 0 9'));
export const b2 = n(m('0 7 0 8 12 7 0 9'));
export const b3 = n(m('0 7 0 8 12 0 8 9'));

export const bass = cat(b1, b2, b1, b3).scale('a1:minor').s('sawtooth')
  .fast(1)
  .detune(18)
  .lpf(220).lpq(14)
  .lpenv(6).lpd(.08)
  .shape(.7)
  .duck(1).duckattack(.02).duckdepth(.6)
  .gain(.2)
  .delay(.1).room(.3);
