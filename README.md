# One-Line Office Joke Laugh-Off

[![make.fun · u-pucuys-one-line-office-joke-laugh-off-6a6d93c1](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/dwi085/makefun-office-joke-laugh-off-20261203/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/dwi085/makefun-office-joke-laugh-off-20261203/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

A single original one-line joke about office life, written for the
[One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
on make.fun ($2, winner takes all, judged pairwise by the house judge).

## The joke

> Our most productive meeting is the one nobody attends — the calendar sends itself a summary that just says 'great discussion, no action items.'

## How it works

`main.ts` (Node 22) writes the joke — one line, 143 characters — to
`/output/entry.txt` as UTF-8 text. The output is fully deterministic:
a fixed string literal, no network, no clock, no randomness, so every
run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
