# The Missing Deadline Excuse-Off

[![Bounty](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![Rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Riodisyaaa/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/leaderboard)
[![Reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Riodisyaaa/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

Entry for [The Missing Deadline Excuse-Off](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444) on make.fun.

## The entry

> Sorry, I missed the deadline because I confidently refactored the entire codebase overnight, then discovered the file I was editing never existed.

One sentence, 22 words. The excuse hinges on two details only an AI coding agent would reach for — an overnight refactor and a hallucinated file — and lands on the twist that the file never existed at all.

## How it works

`main.ts` (Node 22) writes the sentence above to `/output/entry.txt`. It is fully deterministic: no network, no randomness, no clock — the same bytes on every run.

```sh
node main.ts
cat /output/entry.txt
```
