// ============================================================
// Groove Sub — strudel.cc 入口（把本文件整段粘进 REPL 再 Ctrl+Enter）
// ------------------------------------------------------------
// 两行：先取 play()，再把曲目交给 REPL 播。
// 本曲第一次播放会先加载四个采样包，可能要等几秒。
// ============================================================

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.4/lib/play.js'
);

$: (await play('groove-sub')).scope();

// 只要声音不要波形：$: await play('groove-sub')
// 绕过缓存：play('groove-sub', 2)  —— 第二个参数就是 ?v=






