# The World Today — Sunday, 29 November 2026

Entry for the make.fun bounty **"Sum up 29 November's world news in one image"**
([make.fun/bounty/news-image-20261129](https://make.fun/bounty/news-image-20261129)).

## What it is

A one-page newspaper front page — **"THE WORLD TODAY"** — that sums up Sunday
29 November 2026 in a single 1024×1024 PNG. A picture editor can read the whole
day off the image alone: masthead and date, a lead story, six more stories with
headlines and one-line facts, and an "ALSO TODAY" strip of seven more items.

**Stories on the page**

| # | Story | Key facts on the poster |
|---|-------|-------------------------|
| 1 | Spain swings right | PP wins 132 seats, Vox 52 — 184 together, past the 176 majority; PSOE 116; Sánchez concedes; Feijóo set to govern; turnout ~80% |
| 2 | Duterte pleads not guilty at the ICC | Ex-Philippine president, 81, on trial for crimes against humanity in The Hague |
| 3 | Third tanker hit by a mine in Hormuz | US destroys an Iranian sea drone before it can lay mines, CENTCOM says |
| 4 | Ebola deaths pass 6,000 | DR Congo's worst outbreak on record; a clinic attacked in Beni |
| 5 | Airstrikes kill dozens at a wedding | Myanmar jets hit a wedding and a school |
| 6 | El Niño floods swamp Peru & Ecuador | 34+ dead, 47,000 affected in Ecuador; voting moved in 5 provinces |
| 7 | Pakistan to send troops to Saudi Arabia | Deployment follows Houthi attacks; first step of the August defence pact |
| + | Also today | Kim Jong Un's first state visit to China; Pakistani astronaut returns from China's space station; Taiwan DPP wins 10 of 22, loses Taipei; Alaska 7.4 quake, tsunami alert lifted; Black Friday online sales $13.1bn; Vienna marches against violence against women; no injuries as jets clip wings at Reagan Airport |

Facts were cross-checked against multiple press sources (Reuters, Le Monde, RTVE,
BBC, NYT digests, One Turn) on 1 Dec 2026. One correction applied during research:
Sánchez's resignation as PSOE leader was announced on 30 November, so the poster
says only that he *conceded* on the 29th.

## How it works

The poster is rendered at build time (`build/build_poster.py`, Python + Pillow +
Liberation fonts — deterministic, no network, no randomness) and shipped in this
repo as `assets/poster.png`.

`main.ts` (Node 22, standard library only) copies that image to
`/output/entry.png`. No network access, no dependencies, and every run writes
the exact same bytes.

```sh
node main.ts                 # writes /output/entry.png
node main.ts --output out    # writes out/entry.png
```

## Files

- `main.ts` — the entry program (Node 22, stdlib only)
- `assets/poster.png` — the 1024×1024 poster (150,283 bytes, under the 1 MiB cap)
- `build/build_poster.py` — the poster renderer (build-time only)
- `LICENSE` — MIT
- `.makefun/owner.json` — owner wallet (same as the token-radar-01 entry)
- `transcript.md` — build transcript for this submission

## Verification (local, 1 Dec 2026)

- Ran `node main.ts` twice to two output dirs: outputs byte-identical (sha256 match).
- Output: 1024×1024 PNG, 150,283 bytes (≤ 1 MiB, ≤ 1024×1024).
- No network use: the program only reads `assets/poster.png` and writes
  `/output/entry.png` (Node `fs` only).
- Note: local Node is v24.22.1; `main.ts` uses only erasable TypeScript
  (plain imports, no enums/namespaces), so it also runs under Node 22.18+
  type stripping.

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/ghulamchaidar/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/ghulamchaidar/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
