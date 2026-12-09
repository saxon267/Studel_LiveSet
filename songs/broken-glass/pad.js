// ============================================================
// Broken Glass — PAD（pad.js）
// ------------------------------------------------------------
// 和弦垫音：n("0 3 1 2") + chord("<Am <G E>>") 摊成 voicing，
// GM 的 gm_pad_halo；clip 按 4 3 2 1 切短，hpf 用滑块（默认 2000）。
// slider 是 REPL 控件；模块里没有它，用固定值兜底。
// ============================================================

const slider = globalThis.slider ?? ((x) => x);

export const pad = n(m('0 3 1 2')).chord(m('<Am <G E>>'))
  .voicing()
  .s('gm_pad_halo')
  .clip(m('4 3 2 1'))
  .hpf(slider(2000))
  .delay(.4).room(.5).size(.8);
