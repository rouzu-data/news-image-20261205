# The World in One Page — 5 December 2026

An 832 × 832 broadsheet that sums up Saturday 5 December 2026 in one image: three lead stories, ten secondary cards, fifteen headline briefs, and a world map that pins the thirteen main stories to the places they happened.

The entry is deliberately image-first. Everything the judge sees is in `entry.png`; the HTML and SVG are the offline source used to draw it.

## What the page contains

- **Three leads** — the disputed Hormuz F-16 loss, the Reko Diq mine attack and hostage seizure, and the Fujian tunnel fire that killed 26.
- **Ten secondary stories** — MI6's AI warning, The Gambia's election, Mike Waltz's return as press secretary, bitcoin below $50,000, the Boulin cold case, Gaza's flooded camps, the Fort Hood execution, the record El Niño, the WBBL final, and the Caine Prize AI row.
- **Fifteen briefs** — from Kharkiv and the Jurassic Coast to Ethiopia, Sudan, Beirut, Kashmir, Poland, Brazil, Pretoria and Australia.
- **A UTC ticker** — the reporting times that anchor the page to 5 December.
- **A world map** — pins 1–3 for the leads and 4–13 for the secondary cards.
- **A date-check strip** — five major stories from 4 December that were deliberately left out, so the day boundary is visible rather than implied.

## Verification rule

Every story in the main page was checked against reporting published on 5 December 2026 (UTC), and each is a development that happened that day; Friday context is labelled as context, not counted as the day's news. The date-check strip names the 4 December stories that were excluded even though they were prominent. The sources and timestamps are recorded in `SOURCES.md`.

## Rebuild

The image is generated offline; the grader only copies the finished PNG.

```sh
node build.mjs          # writes page.html from the story data
node render.mjs         # headless Chromium screenshot -> entry.png (832x832)
mkdir out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` is standard-library Node only. It verifies the PNG signature, the 832 × 832 dimensions and the 1 MiB cap, then copies the bytes to the output directory.

## License

MIT. See `LICENSE`.
