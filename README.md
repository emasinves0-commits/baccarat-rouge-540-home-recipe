# Ruby Air at Home

A DIY inspired-by home recipe for the Baccarat Rouge 540 scent, built for the [make.fun bounty](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670).

## The recipe

The entry text is written by `main.ts` to `/output/entry.txt`. It is an original inspired-by blend from the public notes (saffron, jasmine, amberwood, ambergris, fir balsam, cedar, sugar cane, ambroxan, oakmoss), not a copy of the commercial formula.

Design choices a working perfumer would recognise:

- **Gram-accurate formula**: nine materials weighed on a 0.01 g scale sum to exactly 6.00 g of concentrate; diluted with 24.00 g perfumer's alcohol for 30.00 g at 20% (extrait strength). The program re-checks both sums before writing.
- **Buyable stand-ins for restricted notes**: real ambergris is restricted and costly, so ambroxan carries the ambergris radiance; Iso E Super builds the amberwood; Safraleine gives the saffron facet without "saffron essential oil" fantasy; ethyl maltol solution supplies the sugar-cane sweetness.
- **Knowing order**: fir balsam and the maltol solution are warmed first, the woody-amber spine follows, Hedione and jasmine lift the heart, and Safraleine goes in last so the saffron stays bright.
- **Practical finish**: 21-day dark maceration suited to resins, a blotter settled-test on days 7/14/21, patch-test guidance, 2-spray wear, upright cool-dark storage, and a one-line fix for an over-sweet batch.

## How to run

```sh
node main.ts              # writes the recipe to /output/entry.txt
node main.ts --self-test  # validates length, formula sums and round-trip
bun run main.ts --self-test
```

Node 22+ or Bun, no dependencies, `node:fs` only.

[![make.fun](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/emasinves0-commits/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/emasinves0-commits/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
