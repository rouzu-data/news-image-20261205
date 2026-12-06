# The World in One Page — 5 December 2026

An 832 × 832 broadsheet that sums up Saturday 5 December 2026 in one image: three lead stories, eight secondary cards, nine headline briefs, and a clean world map that pins the eleven main stories to the places they happened.

The entry is deliberately image-first. Everything the judge sees is in `entry.png`; the HTML and inline SVG are the offline source used to draw it.

## What the page contains

- **Three leads** — the disputed Hormuz F-16 loss, the Reko Diq mine attack, and the Fujian tunnel fire that killed 26.
- **Eight secondary cards** — MI6's AI warning, The Gambia's election, the Mangione sentencing filing, the attack on Machado's convoy, the Zaporizhzhia drone strike, Gaza's flooded camps, the Fort Hood execution, and the WBBL final.
- **Nine briefs** — bitcoin below $50,000, the Caine Prize AI row, Kharkiv's clear-up, the tanker off the Jurassic Coast, the Channel deaths, Sudan's food kitchens, Hezbollah's campaign, Kashmir's first snow, and Greece's tax-portal outage.
- **Six KPI figures** — 26, 8, 12, $48,260, 1961, and 6, each tied to a story on the page.
- **A world map** — numbered pins 1–11, checked against Natural Earth land polygons, with no place-name microtext.
- **A single masthead claim** — `20 DATED STORIES • 6 CONTINENTS • ALL TIMES UTC`, matching the 20 items exactly.

## Verification rule

Every story on the page is a 5 December 2026 development. Stories whose underlying event happened on Friday 4 December were left out even when a follow-up article appeared on Saturday. Each byline time is the outlet's publication time, and the full list is in `SOURCES.md`.

The build runs a DOM diagnostic at 832 × 832 to catch clipped text, elements outside the page, and overlapping blocks. A temporary 300 × 300 render is checked for the small-size view and then deleted.

## Rebuild

The image is generated offline; the grader only copies the finished PNG.

```sh
node build.mjs          # writes page.html from the story data
node render.mjs         # headless Chromium screenshot -> entry.png (832x832)
node render.mjs --preview  # also writes a temporary 300x300 preview
mkdir out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` is standard-library Node only. It verifies the PNG signature, the 832 × 832 dimensions, the 1 MiB cap, and the final IEND chunk, then copies the bytes to the output directory.

## License

MIT. See `LICENSE`.
