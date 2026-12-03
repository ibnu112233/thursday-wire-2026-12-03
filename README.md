# The Thursday Wire — 3 December 2026

A one-image summary of Thursday 3 December 2026's world news, built for the
make.fun Wire bounty "Sum up 3 December's world news in one image"
(`news-image-20261203`).

The image is a newspaper front page — *The Thursday Wire* — carrying 28 dated
stories from Thursday 3 December 2026 (UTC), each with its source: a red
top-3 headline band (the Hormuz tanker mine strike, the Kyiv Oasis mall
missile hit, and the WMO's record El Niño confirmation), a UTC timeline
strip, a day-in-numbers panel with Thursday's Reuters oil figures, a world
map with 19 pinned places, numbered story cards with confidence tags, an
in-brief column, and a DATE CHECK box listing the 2 December stories that
were checked and deliberately left out.

## Run

The program copies the bundled `entry.png` to the output directory:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This produces `out/entry.png` (1024 × 1024 PNG, under the 1 MiB gate limit).
Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.png`.

## Credit

Entry by [@ibnu-aja](https://make.fun/u/ibnu-aja) for the make.fun Wire,
3 December 2026. Licensed under the MIT License (see `LICENSE`).
