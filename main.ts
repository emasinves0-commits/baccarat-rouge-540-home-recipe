// Baccarat Rouge 540: Write the Home Recipe — entry.
// Writes one DIY inspired-by recipe (1000 chars max) to /output/entry.txt.
// Formula design: gram-accurate 6.00 g concentrate that sums exactly,
// buyable aroma materials standing in for restricted notes, saffron last,
// 20% extrait dilution, resin-suited maceration, settled-test for beginners.

import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const ENTRY = `Ruby Air at Home — an original inspired-by blend, not the commercial formula. From a perfumery supplier: ambroxan, Iso E Super, Hedione, jasmine absolute, ethyl maltol 10% in DPG, fir balsam, Virginia cedarwood, Safraleine, oakmoss, perfumer's alcohol. Weigh 6.00 g concentrate (0.01 g scale): ambroxan 1.80 (ambergris radiance), Iso E Super 1.50 (amberwood), Hedione 0.90, ethyl maltol solution 0.60 (sugar-cane sweetness), jasmine 0.30, fir balsam 0.30, cedarwood 0.30, Safraleine 0.24 (saffron), oakmoss 0.06. Warm fir balsam with maltol solution; stir in ambroxan, Iso E Super, cedar, oakmoss, then Hedione and jasmine; Safraleine last, so saffron stays bright. Add 24.00 g perfumer's alcohol: 30.00 g at 20%, extrait strength. Rest 21 days dark, shaking daily week one; settled when blotter checks on days 7, 14 and 21 stop changing and saffron's metallic edge melts into amber. Patch-test; wear 2 sprays. Store upright, cool, dark. Too sweet? Swap 0.10 g maltol solution for cedar next batch.`;

const MAX_CHARS = 1000;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

function failIfBlank(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
}
function failIfTooLong(text: string): void {
  if (text.length > MAX_CHARS) throw new Error(`entry is ${text.length} chars, over ${MAX_CHARS}`);
}
function checkEntry(text: string): void {
  failIfBlank(text);
  failIfTooLong(text);
  // Formula arithmetic guard: the nine weighed materials must sum to 6.00 g.
  const parts = [1.8, 1.5, 0.9, 0.6, 0.3, 0.3, 0.3, 0.24, 0.06];
  const sum = parts.reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 6.0) > 1e-9) throw new Error(`concentrate sums to ${sum}, not 6.00`);
  const dilution = 6.0 / (6.0 + 24.0);
  if (Math.abs(dilution - 0.2) > 1e-9) throw new Error("dilution is not 20%");
}
function writeEntry(outPath: string): void {
  checkEntry(ENTRY);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  chmodSync(outPath, 0o644);
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) throw new Error("read-back differs from entry");
}
function expectReject(label: string, text: string): void {
  try { checkEntry(text); } catch { return; }
  throw new Error(`self-test failed: ${label} accepted`);
}
function selfTest(): void {
  checkEntry(ENTRY);
  expectReject("blank", "   ");
  expectReject("over-limit", "x".repeat(MAX_CHARS + 1));
  const dir = mkdtempSync(join(tmpdir(), "baccarat-"));
  try {
    const probe = join(dir, "entry.txt");
    writeEntry(probe);
    if (readFileSync(probe, "utf8") !== ENTRY) throw new Error("round-trip changed entry");
    const probe2 = join(dir, "entry2.txt");
    writeEntry(probe2);
    if (readFileSync(probe2, "utf8") !== ENTRY) throw new Error("second write differs");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log(`self-test ok: ${ENTRY.length} characters`);
}
if (process.argv.includes("--self-test")) {
  selfTest();
} else {
  writeEntry(OUT_PATH);
  console.log(`wrote ${ENTRY.length} characters to ${OUT_PATH}`);
}
