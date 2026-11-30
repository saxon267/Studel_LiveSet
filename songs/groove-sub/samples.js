// ============================================================
// Groove Sub — 采样包加载（samples.js）
// ------------------------------------------------------------
// 原谱开头就是四个 await samples(...)，缺一个包对应的 s() 就会哑。
// 这是普通 ES 模块的顶层 await：play() 里 import 本曲时会等它加载完。
// ============================================================

await samples('github:algorave-dave/samples');
await samples('github:sonidosingapura/blu-mar-ten/main/Vocals');
await samples('github:sonidosingapura/blu-mar-ten/main/Pads');
await samples('github:sonidosingapura/blu-mar-ten/main/FX');
