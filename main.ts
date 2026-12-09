// The funniest thing your phone would say if it could talk.
//
// The joke: the owner whispers to the phone at 2 a.m. as if it were a
// trusted confidant keeping a secret — but the phone is a phone, and it
// has already told Google everything. One clear idea, in the phone's
// own voice, with a turn the owner did not see coming.
//
// Writes exactly one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You whisper to me at 2 a.m. like I am a secret. I am a phone. I have already told Google everything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
