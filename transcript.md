# Build transcript — make.fun bounty news-image-20261129

**Bounty:** "Sum up 29 November's world news in one image" — https://make.fun/bounty/news-image-20261129
**Prize:** $100 total, 50 places paid (1st $20). **Deadline:** Tue 1 Dec 2026 07:00 WIB (00:00 UTC).
**Built:** 1 Dec 2026, ~01:00–01:30 WIB, by a Muse subagent (build only — nothing submitted, no GitHub repo created).

## What was built

A one-page newspaper front page, "THE WORLD TODAY", 1024×1024 PNG, summarising
Sunday 29 November 2026. Masthead + date, lead story (Spain election) with a
seat-count stat strip, six further stories with headlines and one-line facts, and
an "ALSO TODAY" strip with seven more items — 14 stories in total, all readable
in the image itself (the AI judge has no news feed).

**Entry layout** (`entry/` — this is the repo-to-be):

- `main.ts` — Node 22, stdlib only (`node:fs`, `node:path`, `node:url`); copies
  `assets/poster.png` to `/output/entry.png` (supports `--output` and
  `MAKEFUN_OUTPUT_DIR`, same pattern as the token-radar-01 entry).
- `assets/poster.png` — the poster, 1024×1024, 150,283 bytes.
- `build/build_poster.py` — the poster renderer (PIL + Liberation fonts;
  deterministic, no network, no randomness). Kept in the repo so the image is
  reproducible.
- `README.md`, `LICENSE` (MIT), `.makefun/owner.json` (wallet
  `4rTSd7ATiUnf5Bx8BWbqSehbMyYw8bHp5cTpYTEv9BaA`, same as the token-radar-01
  entry, per the established pattern).
- `transcript.md` — this file.

## News research (web search, 1 Dec 2026)

Top stories of Sunday 29 Nov 2026, cross-checked across several sources:

1. **Spain election** — PP 132 seats, Vox 52, PSOE 116; PP+Vox 184, past the 176
   majority; Sánchez concedes; Feijóo set to govern; turnout ~80%.
   Sources: Reuters ("Spain will pivot on migrants, stall on growth", 30 Nov),
   Le Monde, RTVE via wfbnews, One Turn, Helsinki Times.
2. **Duterte pleads not guilty at the ICC** — ex-Philippine president, 81, on
   trial for crimes against humanity in The Hague. Sources: One Turn, Rest of
   the World Report.
3. **Third tanker hit by a mine in the Strait of Hormuz**; US destroys an
   Iranian sea drone before it can lay mines (CENTCOM). Sources: One Turn,
   The Boston Report, AppiSToS.
4. **Ebola deaths pass 6,000 in DR Congo** (6,025) — worst outbreak on record;
   clinic attacked in Beni. Source: One Turn.
5. **Myanmar airstrikes kill dozens of civilians** at a wedding and a school.
   Source: BBC via Asas Press digest.
6. **El Niño floods in Peru & Ecuador** — 34+ dead, 47,000 affected in Ecuador;
   voting moved in 5 provinces. Source: Asas Press digest.
7. **Pakistan to send troops to Saudi Arabia** after Houthi attacks; first step
   of the August defence pact. Sources: Seven Lights, AppiSToS, The Boston Report.
8. Also today: Kim Jong Un's first state visit to China (announced 29/30 Nov);
   Pakistani astronaut Muhammad Zeeshan Ali returns from China's space station
   (Shenzhou-23); Taiwan local elections — DPP wins 10 of 22, loses Taipei;
   Alaska 7.4 quake, tsunami advisory cancelled; Black Friday online sales
   $13.1bn; Vienna march against violence against women; American Airlines
   wingtip collision at Reagan National, no injuries.

**Correction applied during research:** Reuters reports Sánchez announced his
resignation as PSOE leader on 30 November, so the poster says only that he
*conceded* on the 29th — the resignation is not claimed as a 29 Nov fact.

## Design decisions

- Rendered with PIL + real text (Liberation Serif/Sans) rather than an
  AI image generator: text accuracy is the whole point of this bounty, and
  generated images garble headlines. First render overflowed the "ALSO TODAY"
  list off the canvas; fixed by tightening spacing and making the strip
  two-column. Final layout verified visually: everything fits, nothing clipped.
- Classic front-page hierarchy: masthead → lead with stat strip → 2-column
  row → 3-column row → full-width story → "ALSO TODAY" strip → source footer.

## Verification (local, 1 Dec 2026)

- `node main.ts --output /tmp/ni-out1` and `--output /tmp/ni-out2`:
  both outputs byte-identical, sha256
  `8d6cff4ecd7187587debea75336a6b39b8fd9939d1e7938ab634cc6ba0ce54f1`,
  identical to `assets/poster.png`.
- Output: 1024×1024 PNG, 150,283 bytes (limit: ≤1 MiB, ≤1024×1024). Pass.
- No network: `main.ts` contains no fetch/http/socket usage; it only reads
  `assets/poster.png` and writes `/output/entry.png`.
- Poster visually inspected at full size: all 14 stories legible, no overflow.

## Untested / open items

- **Node 22 execution not tested locally** — only Node v24.22.1 is installed
  here. `main.ts` uses only erasable TypeScript (plain imports, no
  enums/namespaces/parameter properties), so it should run under Node 22.18+
  type stripping, but that exact runtime was not available to check.
- **Not submitted, no GitHub repo created** — per the task. Repo creation and
  submission are the parent agent's / user's step.
- **Account note (from MEMORY.md, 1 Dec 00:57 WIB):** the user's Chrome session
  is signed in to make.fun as @ghulam-chaidar22, not @zesty-wren-33-5752 (the
  radar-7 account). This entry's `.makefun/owner.json` carries the radar-7
  wallet (per the established pattern), so confirm which make.fun account will
  submit this entry before creating the repo/submitting.
