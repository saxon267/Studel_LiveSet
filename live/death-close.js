// ============================================================
// Death Close — strudel.cc 入口（把本文件整段粘进 REPL 再 Ctrl+Enter）
// ------------------------------------------------------------
// 两行：先取 play()，再把曲目交给 REPL 播。
// 本曲有超低音与 pluck 音高，用 _pianoroll 音高图；只要声音用注释版。
// ============================================================

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.4/lib/play.js'
);

$: (await play('death-close'))._pianoroll();

// 只要声音不要图：$: await play('death-close')
// 绕过缓存：play('death-close', 2)  —— 第二个参数就是 ?v=






