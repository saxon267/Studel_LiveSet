// ============================================================
// 聚焦 Focus — strudel.cc 入口（把本文件整段粘进 REPL 再 Ctrl+Enter）
// ------------------------------------------------------------
// 两行：先取 play()，再把曲目交给 REPL 播。
// 本曲用 punchcard 鼓点图（原谱的 _punchcard 就挂在 bell1 上，
// 这里对整曲调用，效果一致）；只要声音就用下一行的注释版。
// ============================================================

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.4/lib/play.js'
);

$: (await play('focus'))._punchcard();

// 只要声音不要图：$: await play('focus')
// 绕过缓存：play('focus', 2)  —— 第二个参数就是 ?v=






