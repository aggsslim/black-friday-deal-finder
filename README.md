# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/aggsslim/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/aggsslim/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealBeacon is a Black Friday 2026 deal finder that runs entirely in the browser: 28 real deals, each price-checked on Black Friday itself at its store, with the sale price, the usual price, the discount, a store link, the check time and the source — plus an honest verdict on whether each one is really a deal (new low, strong price, or routine sale). Search, filter by category, store and minimum discount, sort by discount, saving or price, and open any deal for its full price-check detail. No network requests at all — the deals live in the site's own files.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no dependencies — `app/` is plain static files.

## What's inside

- **Deal list** — all 28 deals as cards with store, category, verdict badge, sale price, usual price, discount and saving.
- **Search & filters** — live search, category, store and minimum-discount filters, plus five sort orders; a filtered view can be linked to, e.g. `/?q=sony`.
- **Deal pages** — hash routes (`#/deal/<id>`) with the full verdict, the price-check record (time, source, store) and similar deals in the same category.
- **Verdicts** — 6 new lows, 20 strong prices and 2 routine sales, each with the evidence for it.

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=b9h6rxxc&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
