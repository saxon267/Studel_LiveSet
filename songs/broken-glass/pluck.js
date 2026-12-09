// ============================================================
// Broken Glass — PLUCK（pluck.js）
// ------------------------------------------------------------
// psaltery_pluck 的点句，a3 小调，hpf 1800 削掉低频让它在高频「碎玻璃」。
// pluck(...plks) 同样是 cat 拼接。
// ============================================================

export const pl1 = n(m('0 7 0 0*2'));
export const pl2 = n(m('0 0*2 0 0*2 0 0 7 0'));
export const pl3 = n(m('[<0 0><7 14>]*2'));

export const pluck = (...plks) => cat(...plks).scale('a3:minor').s('psaltery_pluck').hpf(1800);
