// ============================================================
// Sonic Light — strudel.cc 入口（把本文件整段粘进 REPL 再 Ctrl+Enter）
// ------------------------------------------------------------
// 两行：先取 play()，再把曲目交给 REPL 播。
// ============================================================

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.7/lib/play.js'
);

$: await play('sonic-light');

// 绕过缓存：play('sonic-light', 2)  —— 第二个参数就是 ?v=
