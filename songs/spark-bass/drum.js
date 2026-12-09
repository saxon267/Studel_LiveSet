// ============================================================
// Spark Bass — DRUM（drum.js）
// ------------------------------------------------------------
// rumbleKick：一层真底鼓 + 一层 sine 低频 + 一层带 room/roomsize/lpf 的「轰」底鼓。
// 三个工厂都接收 beat（mini 串），调用时才传入节奏型，方便现场换 pattern。
// ============================================================

export const rumbleKick = (beat) => stack(
  s('bd').bank('tr707').gain(0.8).struct(beat),
  note('c2').sound('sine').decay(0.4).lpf(120).gain(0.4).struct(beat),
  s('bd').room(0.7).roomsize(5).lpf(150).gain(0.3).struct(beat),
);

export const snear = (beat) => s('sd').bank('tr707').struct(beat);
export const hat = (beat) => s('hh').bank('tr808').struct(beat);

export const drumKit = stack(
  rumbleKick(m('x - x -')).orbit(1),
  snear(m('- x - x')),
  hat(m('x!7 x*2')),
);
