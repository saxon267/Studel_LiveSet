// ============================================================
// Broken Glass — DRUM（drum.js）
// ------------------------------------------------------------
// 与 Spark Bass 同一套鼓：rumbleKick 三层（真底鼓 + sine 低频 +
// room/roomsize 轰层）+ 军鼓 + 踩镲。
// ============================================================

export const rumbleKick = (beat) => stack(
  s('bd').bank('tr707').gain(0.8).struct(beat),
  note('c2').sound('sine').decay(0.4).lpf(120).gain(0.4).struct(beat),
  s('bd').room(0.7).roomsize(5).lpf(150).gain(0.3).duck(2).struct(beat),
);

export const snear = (beat) => s('sd').bank('tr707').struct(beat);
export const hat = (beat) => s('hh').bank('tr808').struct(beat);

export const drumKit = stack(
  rumbleKick(m('x - x -')),
  snear(m('- x - x')).orbit(1),
  hat(m('x!7 x*2')),
);
