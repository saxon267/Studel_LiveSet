// ============================================================
// Sonic Light（音速光线）— BASS（bass.js）
// ------------------------------------------------------------
// sub 是 sine 超低音，duck 压到 .8 给底鼓让位；
// bass 用工厂函数 `bass(...b)`：传入任意几段音型，cat 拼接后统一处理。
// lpf 用 sine 在 400–1600 之间慢扫（slow 4），lpq 在 2/4/6/12 之间跳；
// 音量也由 sine 在 .4–1.5 之间呼吸（v2 起并进工厂函数）。
// ============================================================

export const sub = n(m('[0 - 0 -]*4')).s('sine').scale('a1:minor')
  .duck(1).duckattack(.01).duckdepth(.8);

export const b1 = n(m('0 - 0 - [0 7] - 14'));
export const b2 = n(m('0 - 0 - 0  7 - 12'));
export const b3 = n(m('[0 - 7 - 14 - <7 6 5 4> -]*2'));

export const bass = (...b) => cat(...b).scale('a2:minor').s('supersaw').fast(2)
  .lpf(sine.range(400, 1600).slow(4)).lpq(m('<2 4 6 12>*2'))
  .detune(1)
  .delay(.2).room(.2)
  .gain(sine.range(.4, 1.5).slow(4));
