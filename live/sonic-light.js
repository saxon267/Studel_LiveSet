// ============================================================
// Sonic Light（音速光线）— strudel.cc 入口
// ------------------------------------------------------------
// 原谱最后是 `$: arr.scope()`，这里对整曲调用，看的是全轨波形。
// ============================================================

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.8/lib/play.js'
);

$: (await play('sonic-light')).scope();

// 只要声音不要波形：$: await play('sonic-light')
// 绕过缓存：play('sonic-light', 2)  —— 第二个参数就是 ?v=
