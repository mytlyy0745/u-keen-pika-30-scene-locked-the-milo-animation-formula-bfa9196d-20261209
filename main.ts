// Scene-Locked: The Milo Animation Formula
// Writes the formula as deterministic plain text to /output/entry.txt.
// No network, no randomness, no time dependence: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `MILO FORMULA — Scene-Locked
TEMPLATE: [LOCK]+[action]+[camera]+[light]+[sound]; same five slots every shot.
LOCK (paste verbatim every shot): Milo, small orange tabby, round face, amber eyes, cream belly, red scarf; 3D Pixar-style, soft fur. Same wording, proportions, palette, always.
SOUND LOCK: rain loop -18dB, lantern hum 220Hz sine -24dB, piano C major, warm narrator; same mix every scene.
TOOLCHAIN: Midjourney v6 (seed 4177, 16:9, raw) > Runway Gen-4 (24fps, cam lock, motion 5) > Topaz Video AI (4K) > ElevenLabs + Audition.
WORKFLOW: 1 lock+seed; 2 five keyframes; 3 4s clips; 4 sound bed first, cut to it; 5 grade teal shadows/amber highlights; 6 QC cat identical frame to frame.
SCENES: 1 Rainy street: Milo under awning, low angle, blue rain. 2 Lantern found: glow in puddle, close-up. 3 Lantern lit: amber on fur, slow push-in. 4 Rain eases: hum rises, wide shot. 5 Dawn: Milo carries lantern home, golden light, crane up.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA + "\n", "utf8");
