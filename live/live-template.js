// ============================================================
// Live Template — strudel.cc 入口（把本文件整段粘进 REPL 再 Ctrl+Enter）
// ------------------------------------------------------------
// 原谱开头有 initHydra()（Hydra 视觉模块），本谱没有实际画面，保留以便加载。
// ============================================================

await initHydra();

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.4/lib/play.js'
);

$: await play('live-template');

// 绕过缓存：play('live-template', 2)  —— 第二个参数就是 ?v=
