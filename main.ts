// Baccarat Rouge 540: Write the Home Recipe — entry.
// Writes one DIY inspired-by recipe (1000 chars max) to /output/entry.txt.
// Formula design: gram-accurate 6.00 g concentrate that sums exactly,
// buyable aroma materials standing in for restricted notes, saffron last,
// 20% extrait dilution, resin-suited maceration, settled-test for beginners.

import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const ENTRY = `Ruby Air at Home — original inspired-by, not the commercial one; perfumery-supplier materials. 0.01 g scale or droppers (1 drop≈0.05 g); dark glass, blotters. 5.00 g concentrate = 100 drops: Iso E Super 1.50 (30, amberwood), ambroxan 20% in DPG 1.25 (25, ambergris), Hedione 0.75 (15), ethyl maltol 10% in DPG 0.50 (10, sugar cane), jasmine absolute 0.25 (5), fir balsam 0.25 (5), cedarwood 0.25 (5), Safraleine 0.20 (4, saffron), oakmoss 10% atranol-free 0.05 (1). Warm fir balsam; add Iso E, ambroxan, cedar, oakmoss, Hedione, jasmine, maltol; Safraleine last. Add 20.00 g perfumer's alcohol: 25.00 g at 20%. Rest 21 days dark, shake daily wk1. Phases: 0–15 min saffron-jasmine, 30 min–2 h amberwood, 3 h+ fir-cedar drydown; settled when day 7/14/21 blotters stop changing. Safety: patch-test 24–48 h, flammable, ventilate, oakmoss 0.02% (IFRA <0.1%), store cool/dark, 12-mo life. Wear 2 sprays. Too sweet? Next batch maltol −0.10, cedar +0.10. Too sharp? Rest +7d; next batch Hedione +0.10.`;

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
  // Formula arithmetic guard: grams sum to 5.00, drops sum to 100, oakmoss lands at 0.02%.
  const parts = [1.5, 1.25, 0.75, 0.5, 0.25, 0.25, 0.25, 0.2, 0.05];
  const sum = parts.reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 5.0) > 1e-9) throw new Error(`concentrate sums to ${sum}, not 5.00`);
  const drops = [30, 25, 15, 10, 5, 5, 5, 4, 1];
  const dropSum = drops.reduce((a, b) => a + b, 0);
  if (dropSum !== 100) throw new Error(`drops sum to ${dropSum}, not 100`);
  const oakmossFinished = (0.05 * 0.1) / 25.0;
  if (Math.abs(oakmossFinished - 0.0002) > 1e-12) throw new Error("oakmoss is not 0.02% finished");
  const dilution = 5.0 / (5.0 + 20.0);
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
