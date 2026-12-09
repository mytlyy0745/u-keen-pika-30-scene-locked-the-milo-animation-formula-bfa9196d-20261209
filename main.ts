// Scene-Locked: The Milo Animation Formula
//
// What this program does:
//   Writes the full animation formula as deterministic plain text to
//   /output/entry.txt. One fixed string, no network, no randomness, no
//   time dependence — the same bytes on every run.
//
// How the formula is structured (seven labelled blocks, in order):
//   1. TEMPLATE — the five-slot shot grammar ([LOCK]+[action]+[camera]
//      +[light]+[sound]) reused verbatim for every shot.
//   2. LOCK — the character bible: Milo's look, style and palette, pasted
//      word-for-word into every prompt so the cat stays identical.
//   3. SOUND LOCK — the fixed audio bed (levels and tones) shared by all
//      scenes, so the mix never drifts between shots.
//   4. TOOLCHAIN — the four tools in pipeline order, with their locked
//      settings (seed, frame rate, resolution).
//   5. WORKFLOW — the six production steps, from locking the seed to the
//      final frame-to-frame QC pass.
//   6. SCENES — the five-scene arc (rainy street → lantern found → lantern
//      lit → rain eases → dawn), each a one-line shot description.
//
// The only output is the text below plus one trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `MILO FORMULA — Scene-Locked
TEMPLATE: [LOCK]+[action]+[camera]+[light]+[sound]; same five slots every shot.
LOCK (paste verbatim every shot): Milo, small orange tabby, round face, amber eyes, cream belly, red scarf; 3D Pixar-style, soft fur. Same wording, proportions, palette, always.
SOUND LOCK: rain loop -18dB, lantern hum 220Hz sine -24dB, piano C major, warm narrator; same mix every scene.
TOOLCHAIN: Midjourney v6 (seed 4177, 16:9, raw) > Runway Gen-4 (24fps, cam lock, motion 5) > Topaz Video AI (4K) > ElevenLabs + Audition.
WORKFLOW: 1 lock+seed; 2 five keyframes; 3 4s clips; 4 sound bed first, cut to it; 5 grade teal shadows/amber highlights; 6 QC cat identical frame to frame.
SCENES: 1 Rainy street: Milo under awning, low angle, blue rain. 2 Lantern found: glow in puddle, close-up. 3 Lantern lit: amber on fur, slow push-in. 4 Rain eases: hum rises, wide shot. 5 Dawn: Milo carries lantern home, golden light, crane up.`;

// Output gate (make.fun text-entry rules): the entry must be non-empty and
// at most 1000 characters. FORMULA is a plain JS string, so it is valid
// UTF-8 by construction; the length check is the real guard. Throw instead
// of writing a broken entry — a failed run must never produce a bad file.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(
    `entry out of gate: ${FORMULA.length} chars (must be 1-1000)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA + "\n", "utf8");
