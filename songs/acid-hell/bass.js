// ============================================================
// ACID HELL — ACID BASS（bass.js）
// ------------------------------------------------------------
// 这条贝斯是全曲主角：
//   b1 = 0 7 0 8 0 7 0 9
//   b2 = 0 7 0 8 12 7 0 9
//   b3 = 0 7 0 8 12 0 8 9
// 用 cat(b1,b2,b1,b3) 串成四小节循环，a2 小调。
// 音色 = sawtooth + detune(18) 加厚 → lpf(220) 极低 + lpq(14) 高共振
//        + lpenv(6)/lpd(.08) 快滤波包络 + shape(.7) 失真，
// 是典型的 acid 配方；再挂 duck(1) 和底鼓咬合。
// ============================================================

export const b1 = n(m('0 7 0 8 0 7 0 9'));
export const b2 = n(m('0 7 0 8 12 7 0 9'));
export const b3 = n(m('0 7 0 8 12 0 8 9'));

export const acidBass = cat(b1, b2, b1, b3).scale('a2:minor').s('sawtooth')
  .fast(1)
  .detune(18)
  .lpf(220).lpq(14)
  .lpenv(6).lpd(.08)
  .shape(.7)
  .duck(1).duckattack(.02).duckdepth(.6)
  .gain(.2)
  .delay(.1).room(.3);
