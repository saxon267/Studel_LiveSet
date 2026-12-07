// ============================================================
// Spark Bass — DRUM（drum.js）
// ------------------------------------------------------------
// 这套鼓的关键是 rumbleKick：一层真底鼓 + 一层 sine 低频 + 一层
// 带 room/roomsize/lpf 的「轰」底鼓（第三层挂 .duck(2) 给第 2 路让位）。
// struct 的 beat 参数由调用处传入 mini 串。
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
