// ============================================================
// Spark Bass — BASS（bass.js）
// ------------------------------------------------------------
// node_bass1 = [0 7][0 6][0 5][0 8]
// node_bass2 = [9 - 7? - 0 - 14? -]*4（? 是随机掉拍）
// bass(mnote1, mnote2) 用 cat() 把两段串起来：supersaw + a2 小调，
// lpf 用 sine 在 1300-2500 之间慢扫，lpq 用 <10 20 20 10>*8 出「火花」般的共振。
// sub() 是独立工厂：sine 超低音 [0 - 0 -]*4，duck(1) 让位给底鼓。
// ============================================================

export const node_bass1 = n(m('[0 7][0 6][0 5][0 8]'));
export const node_bass2 = n(m('[9 - 7? - 0 - 14? -]*4'));

export const sub = () => n(m('[0 - 0 -]*4')).s('sine').scale('a1:minor').release(.5)
  .duck(1).duckatt(.02).duckdepth(.8);

export const bass = (mnote1, mnote2) => cat(mnote1, mnote2).s('supersaw').scale('a2:minor')
  .lpf(sine.range(1300, 2500).slow(2)).lpq(m('<10 20 20 10>*8'))
  .duck(1).duckatt(.02).duckdepth(.8)
  .delay(.4).room(.6);
