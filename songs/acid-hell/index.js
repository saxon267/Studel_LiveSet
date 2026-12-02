// ============================================================
// ACID HELL — 主工程（index.js）
// ------------------------------------------------------------
// 8 段 arrange，总长 52 cycles：
//   0-2   VOX            2-4   SUB
//   4-8   SUB+BASS       8-16  +DRUM
//   16-24 +VOX           24-28 SUB+BASS
//   28-44 +DRUM+VOX+LEAD 44-52 SUB+BASS+DRUM
//
//   $: await play('acid-hell')
//
// 想要波形：$: (await play('acid-hell')).scope()
// ============================================================

import { drum } from './drum.js';
import { subbass } from './subbass.js';
import { bass } from './bass.js';
import { lead } from './lead.js';
import { vox } from './vocal.js';

// 120 BPM in 4/4
setcpm(120 / 4);

export const song = arrange(
  [2, vox],
  [2, subbass],
  [4, stack(subbass, bass)],
  [8, stack(subbass, bass, drum)],
  [8, stack(subbass, bass, drum, vox)],
  [4, stack(subbass, bass)],
  [16, stack(subbass, bass, drum, vox, lead)],
  [8, stack(subbass, bass, drum)],
);

export default song;
