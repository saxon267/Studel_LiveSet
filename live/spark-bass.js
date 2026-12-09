// ============================================================
// Spark Bass — strudel.cc 入口（把本文件整段粘进 REPL 再 Ctrl+Enter）
// ------------------------------------------------------------
// 两行：先取 play()，再把曲目交给 REPL 播。
// 原谱的 .scope() 挂在贝斯上，这里对整曲调用，看的是全轨波形。
// ============================================================

const { play } = await import(
  'https://cdn.jsdelivr.net/gh/saxon267/Studel_LiveSet@v1.1.3/lib/play.js'
);

$: (await play('spark-bass')).scope();

// 只要声音不要波形：$: await play('spark-bass')
// 绕过缓存：play('spark-bass', 2)  —— 第二个参数就是 ?v=



