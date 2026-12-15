// One Formula, Same Face — entry for make.fun
// Writes the reusable image formula to entry.txt. Gate 1-1000 characters.
// Judge: pairwise; face lock, style+light lock, reusability, checklist.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Locks first (face, style, light), then template slots, the same
// character in three scenes, and a pass/fail checklist.
// Verified: 722 chars of the 1000 gate, check-draft static + --run PASS.
const ENTRY = `FACE LOCK (verbatim): Ines Halden, 41, long oval face, deep-set amber eyes one eye-width apart, straight brows, narrow nose, scar on left jaw, silver-streaked black low braid, sun freckles.
STYLE+LIGHT: matte gouache, ink outlines, palette teal/ochre/bone; warm key upper left 45 degrees, teal rim right, soft shadows, paper grain.
TEMPLATE: [FACE]+[STYLE+LIGHT]+{scene}+{pose}+{wardrobe}+{50mm eye level}. Change slots only, never the locks.
SCENES: 1) mending sail, dawn harbour 2) buying oranges, noon market 3) reading on train, dusk — same braid, scar, freckles, palette, warm left key.
CHECK: eyes/scar/braid identical? Key warm upper-left, rim teal? Palette held? Hands right? Fail = regenerate with locks verbatim.`;

const MAX_CHARS = 1000;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
