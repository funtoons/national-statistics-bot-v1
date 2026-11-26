# Kalandra National Statistics Office

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/funtoons/national-statistics-bot-v1/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/funtoons/national-statistics-bot-v1/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for the fictional Republic of Kalandra, built for
the make.fun bounty "Make the best national statistics site".

The site is a set of plain static files under `app/` — no build step, no
network request, no external font or library. Open `app/index.html` in a
browser (or serve `app/` with any static server) and it works on desktop and
on a phone.

## What it covers

- **Home** — the headline indicators for 2025, a population trend chart, a
  GDP chart, the latest statistical releases, and a snapshot of the nine
  provinces.
- **Population** — total population and growth 2015–2025, age structure,
  urban share, density, and a province table.
- **Economy** — GDP, GDP per capita, inflation, unemployment, trade balance,
  and employment by sector, with switchable charts and year ranges.
- **Health** — life expectancy, infant mortality, hospital beds, physicians,
  health spending, and vaccination coverage.
- **Education** — literacy, enrolment at every level, mean years of
  schooling, education spending, and schools.
- **Regions** — all nine provinces with population, area, density, and GDP
  share; the table sorts and filters.
- **Sources & methods** — where every figure comes from, the survey or
  census behind it, and the release calendar.

Every figure on the site carries its source and year. All figures come from
one data file, `app/data.js`, so the numbers agree across pages. Charts are
drawn as inline SVG from that data by `app/charts.js`; page wiring and
controls live in `app/site.js`.

## The country

Kalandra is fictional. Its figures are invented for this site and are
internally consistent (province populations sum to the national total,
provincial areas sum to the national area, GDP per capita equals GDP divided
by population). Nothing here copies a real statistics office's brand, text,
or images.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` with `buildDossier`
from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice and compare the two outputs — they are byte-identical.

## License

MIT — see `LICENSE`.
