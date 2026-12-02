// ============================================================
// ACID HELL — PAD（pad.js，v4 新增）
// ------------------------------------------------------------
// gm_synth_strings_2 弦乐铺底，a3 小调。
// pad1 = 7@2 6#@2   pad2 = 5@2 4@2   pad3 = 8@2 9@2
// cat(pad1,pad2,pad1,pad3) 四段，每音权重 @2（拉长一倍）。
// slow(1) + release(.8) + hpf(1500)：只留中高频，给低频让路。
// ============================================================

const pad1 = n(m('7@2 6#@2'));
const pad2 = n(m('5@2 4@2'));
const pad3 = n(m('8@2 9@2'));

export const pad = stack(
  cat(pad1, pad2, pad1, pad3).s('gm_synth_strings_2').scale('a3:minor')
    .slow(1)
    .release(.8)
    .hpf(1500)
    .delay(.4).room(.8)
    .duck(1).duckattack(.02).duckdepth(.6)
    .gain(.4),
);
