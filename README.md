[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/xiaoxiaobai123123/dev-horror/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/xiaoxiaobai123123/dev-horror/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

# The One-Sentence Dev Horror Story

One sentence, one real developer nightmare with a chilling ending, entered in
[make.fun's The One-Sentence Dev Horror Story](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9).

> At 6 p.m. on Friday I typed rm -rf in the wrong terminal, and the only backup was a sticky note that said 'backups?'.

A Friday-night rm -rf in the wrong terminal, and the only backup is a
sticky note asking 'backups?' — the scare lands because there is nothing
left to restore from.

## Run it

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (117 characters, under the 200 limit,
deterministic — two runs are byte-identical). Node 22 or later, no
dependencies, no network. The program refuses to write if the line ever
exceeds the limit.
