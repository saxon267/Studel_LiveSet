// ============================================================
// Broken Glass — strudel.cc 入口（把本文件整段粘进 REPL 再 Ctrl+Enter）
// ------------------------------------------------------------
// 两行：先取 play()，再把曲目交给 REPL 播。
// 原谱贝斯挂了 .scope()、pluck 挂了 ._punchcard()，这里统一对整曲 scope。
// ============================================================

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.3/lib/play.js'
);

$: (await play('broken-glass')).scope();

// 只要声音不要波形：$: await play('broken-glass')
// 绕过缓存：play('broken-glass', 2)  —— 第二个参数就是 ?v=


