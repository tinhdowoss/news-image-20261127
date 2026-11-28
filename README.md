# The World in One Day · Friday 27 November 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/tinhdowoss/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/tinhdowoss/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

An entry for make.fun's [news-image bounty](https://make.fun/bounty/news-image-20261127): one illustrated front page
that sums up the world's news of Friday 27 November 2026.

![Front page](edition.png)

## What is on the page

- **Seven key numbers** in a strip under the date, and a UTC timeline of the day.
- **Three leads:** the US disables the Pacific Archer as it runs the Iran blockade; a State Council pledge lifts the
  CSI 300 4.17%; New Zealand's final count leaves the coalition on 65 of 130 seats.
- **Ten drawn stories:** Russia's 155-drone attack on Ukraine, Putin commissioning the Zircon-armed submarine Perm,
  Germany's €556bn 2027 budget, the UK DWP cyber incident, the Shakahola manslaughter verdict in Mombasa,
  Canada's Supreme Court upholding Bill 21, the FAO–WFP 16 hunger hotspots, Mexico's protest over the DEA tip line,
  Uganda's mRNA Ebola trial and India's cabinet backing a 50% bigger parliament.
- **Twenty-eight briefs** grouped by region (41 stories across 10 regions in all), a map of the drawn stories, and
  an editor's check: what was left out because it happened on another day, and how each story is sourced
  (official, reported, on record, claim).

Type is sized to stay readable when the page is shown at about 300 pixels across.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) checks and copies the checked-in `edition.png` to `entry.png`, so both
runs write the same bytes with no network.

## Redraw the page

`edition.html` holds the layout, the stories and every illustration as SVG. `render.mjs` draws it at 1024×1024 with
headless Chromium and reports any text that overflows its box:

```sh
PLAYWRIGHT_DIR=<dir with node_modules/playwright-core> CHROME=<chromium binary> node render.mjs
```

## Sources

Reports of 27 November 2026 from US Central Command, Xinhua, the NZ Electoral Commission, the Ukrainian Air Force,
the Kremlin, the Bundestag, the DWP, Kenya's High Court, the Supreme Court of Canada, FAO and WFP, the Mexican
presidency, the Uganda Virus Research Institute, India's Union Cabinet, Adobe, Reuters, AP, BBC, CBC, CNBC, RNZ,
France 24 and Al Jazeera.

## License

MIT
