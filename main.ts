import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Best AI Video Formula for Animation: one formula text, at most 1000 characters.
const ENTRY = `LOCK-3 FORMULA.
Character: sheet milo-ref.png in every scene: 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D, soft warm light'. Seed 4217, ref 0.85.
Tools: Flux stills -> Kling 2.1 -> ElevenLabs -> Suno -> CapCut. Settings: 9:16 1080x1920, 24fps, 5s, motion 0.4, CFG 0.5, negative: morphing, extra limbs, scarf change.
Template: [sheet] + [one action] + 'same cat, same scarf, smooth slow motion'. Steps: 1 sheet (front/side/3-4) 2 still 3 animate 4 last frame = next start 5 audio 6 check vs sheet, redo drift.
Sound: Milo voice = saved ElevenLabs 'warm young cat' preset, reused verbatim; rain loop -18dB; one Suno 'gentle piano rain 70bpm' under all scenes.
S1 'walks alone in gentle rain, unlit lantern'. S2 'lantern glows warm gold, rain turns to sparkles, Milo meows once' + chime. S3 'shares light with friends under one umbrella' + music +2dB.
Carry-over: seed + ref + last-frame chain fixed; only the action clause changes.
Export: H.264, 16Mbps, Topaz 2x.`;
const MAX = 1000;
const REQUIRED = ["Seed 4217", "milo-ref.png", "S1", "S2", "S3", "24fps", "ElevenLabs", "Template", "H.264"];

function validate(s: string): void {
  if (!s.trim()) throw new Error("entry must not be blank");
  if ([...s].length > MAX) throw new Error(`entry too long: ${[...s].length} > ${MAX}`);
  for (const r of REQUIRED) {
    if (!s.includes(r)) throw new Error(`entry missing required lock: ${r}`);
  }
}

function selfTest(): void {
  const bad = ["", "   ", "x".repeat(MAX + 1), "a formula with no locks at all"];
  for (const b of bad) {
    let threw = false;
    try {
      validate(b);
    } catch {
      threw = true;
    }
    if (!threw) throw new Error(`self-test failed: invalid entry accepted: ${JSON.stringify(b)}`);
  }
  validate(ENTRY);
}

selfTest();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const path = join(dir, "entry.txt");
writeFileSync(path, ENTRY, "utf8");
const back = readFileSync(path, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
