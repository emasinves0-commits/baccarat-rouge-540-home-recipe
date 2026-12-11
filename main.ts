import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Ruby Air at Home — original inspired-by, not the commercial one; perfumery-supplier materials. 0.01 g scale or droppers (1 drop≈0.05 g); dark glass, blotters. 5.00 g concentrate = 100 drops: Iso E Super 1.50 (30, amberwood), ambroxan 20% in DPG 1.25 (25, ambergris), Hedione 0.75 (15), ethyl maltol 10% in DPG 0.50 (10, sugar cane), jasmine absolute 0.25 (5), fir balsam 0.25 (5), cedarwood 0.25 (5), Safraleine 0.20 (4, saffron), oakmoss 10% atranol-free 0.05 (1). Warm fir balsam; add Iso E, ambroxan, cedar, oakmoss, Hedione, jasmine, maltol; Safraleine last. Add 20.00 g perfumer's alcohol: 25.00 g at 20%. Rest 21 days dark, shake daily wk1. Phases: 0–15 min saffron-jasmine, 30 min–2 h amberwood, 3 h+ fir-cedar drydown; settled when day 7/14/21 blotters stop changing. Safety: patch-test 24–48 h, flammable, ventilate, oakmoss 0.02% (IFRA <0.1%), store cool/dark, 12-mo life. Wear 2 sprays. Too sweet? Next batch maltol −0.10, cedar +0.10. Too sharp? Rest +7d; next batch Hedione +0.10.`;

type Material = { name: string; grams: number; drops: number };

const MATERIALS: Material[] = [
  { name: "Iso E Super", grams: 1.5, drops: 30 },
  { name: "ambroxan 20% in DPG", grams: 1.25, drops: 25 },
  { name: "Hedione", grams: 0.75, drops: 15 },
  { name: "ethyl maltol 10% in DPG", grams: 0.5, drops: 10 },
  { name: "jasmine absolute", grams: 0.25, drops: 5 },
  { name: "fir balsam", grams: 0.25, drops: 5 },
  { name: "cedarwood", grams: 0.25, drops: 5 },
  { name: "Safraleine", grams: 0.2, drops: 4 },
  { name: "oakmoss 10% atranol-free", grams: 0.05, drops: 1 },
];

const CONCENTRATE_G = 5.0;
const ALCOHOL_G = 20.0;
const EXPECTED_CHARS = 993;

function guard(): void {
  const grams = MATERIALS.reduce((s, m) => s + m.grams, 0);
  const drops = MATERIALS.reduce((s, m) => s + m.drops, 0);
  const total = grams + ALCOHOL_G;
  const dilutionPct = (grams / total) * 100;
  const oakmoss = MATERIALS.find((m) => m.name.startsWith("oakmoss"));
  if (!oakmoss) throw new Error("oakmoss missing");
  const oakmossFinishedPct = ((oakmoss.grams * 0.1) / total) * 100;
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  if (!near(grams, CONCENTRATE_G)) throw new Error(`grams ${grams} != 5.00`);
  if (drops !== 100) throw new Error(`drops ${drops} != 100`);
  if (!near(dilutionPct, 20)) throw new Error(`dilution ${dilutionPct}% != 20%`);
  if (!near(oakmossFinishedPct, 0.02))
    throw new Error(`oakmoss finished ${oakmossFinishedPct}% != 0.02%`);
  if (oakmossFinishedPct >= 0.1)
    throw new Error("oakmoss finished at/above IFRA cap 0.1%");
  if (ENTRY.length !== EXPECTED_CHARS)
    throw new Error(`entry ${ENTRY.length} chars != ${EXPECTED_CHARS}`);
  for (const m of MATERIALS) {
    if (!near(m.grams / m.drops, 0.05))
      throw new Error(`${m.name}: ${m.grams} g / ${m.drops} drops != 0.05 g per drop`);
    if (!ENTRY.includes(m.name.split(" ")[0]))
      throw new Error(`${m.name} not named in entry text`);
  }
  for (const marker of ["0–15 min", "30 min–2 h", "3 h+", "patch-test 24–48 h", "Safraleine last"])
    if (!ENTRY.includes(marker)) throw new Error(`entry text missing: ${marker}`);
}

function main(): void {
  guard();
  if (process.argv.includes("--self-test")) {
    console.log(`self-test ok: ${ENTRY.length} characters`);
    return;
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, ENTRY, { encoding: "utf8", mode: 0o644 });
  console.log(`wrote ${ENTRY.length} characters`);
}

main();
