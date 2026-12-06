# Hot Take — make.fun entry

[![Bounty: Hot Take](https://img.shields.io/badge/make.fun-Hot_Take-blue)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![Prize: $2](https://img.shields.io/badge/prize-%242-green)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the make.fun **Hot Take** bounty
(`u-pucuys-hot-take-adf310bb`, $2, blind pairwise judge): one line, 1–199
characters — the most controversial but true take on AI coding agents,
stated as a single sentence with no hedging.

## The take (68 characters)

> Nobody owns agent-written code, so every incident becomes an orphan.

Why this line: the test/review angles are already crowded in this bounty,
but nobody has taken the ownership angle — the person who merges
agent-written code rarely understands it well enough to own its failures,
so when it breaks in production the incident has no one who can explain
why it was written that way. Drafts and the reasoning behind each revision
are in [DRAFTS.md](DRAFTS.md).

## Run

Requires Node 22.18+ (the grader runs Node 22.23.4). No dependencies,
no network, no secrets.

```sh
node main.ts
```

It writes the take to `/output/entry.txt` — exactly the text above,
no trailing newline — and prints the character count. The sealed scorer's
gate is UTF-8 text of 1–199 characters, not only whitespace; this entry
is 68 characters, one line, one sentence.

## Bounty

- Competition: https://make.fun/competitions/u-pucuys-hot-take-adf310bb
- Deadline: 7 Dec 2026, 03:00 UTC (10:00 WIB)
- Blind rounds: 3 (round 1 at 6 Dec 2026, 11:04 UTC / 18:04 WIB)
- Prizes: 1st $1.18, 2nd $0.82
- Entrant: [@muspinku](https://make.fun/profiles/muspinku) on make.fun
