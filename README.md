# Placard from 3026: Explain a 2026 Household Object to Future Archaeologists

[![make.fun · u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/nguyenhuong74/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/nguyenhuong74/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

A single deadpan museum wall card from the year 3026, explaining one ordinary 2026 household object — the robot vacuum — to future archaeologists.

## The placard

> Domestic floor disc, 2026: this autonomous vacuum mapped the home, swallowed a charging cable a month, bumped the same chair leg every day, and was forgiven every time because it found its own way home.

## How to run

Requires Node 22+ (stdlib only, no network, deterministic):

```sh
node main.ts
```

This writes the placard sentence to `/output/entry.txt` (one sentence, 202 characters, valid UTF-8). The program validates the gate before writing: the text must be 1–280 characters and exactly one sentence ending with a period.

## License

MIT — see [LICENSE](LICENSE).
