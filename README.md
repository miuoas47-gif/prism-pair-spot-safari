# prism-pair-spot-safari

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/miuoas47-gif/prism-pair-spot-safari/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/miuoas47-gif/prism-pair-spot-safari/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Prism Pair** is a spot-the-difference safari across four hand-painted
canvas scenes — a lantern night market, a coral reef cove, an alpine train
station and a moon greenhouse. Every twin picture hides 12–13 sneaky
changes: a vanished cat, a swapped sign, a moved kettle, a recolored
parasol, an opened treasure chest, a passenger who disappears…

Find them all before the clock runs out. Chain finds to raise your streak
multiplier, spend hints wisely (they pulse gold on one hiding spot), and
beware wrong clicks: they cost 5 seconds and 50 points. Three difficulties,
a keyboard reticle, WebAudio chimes, confetti and a star-rated win screen
round out the hunt. No images, no fonts, no network: every pixel is canvas
primitives and every sound is an oscillator.

## Run it

Play in the browser (any static server works):

```sh
python3 -m http.server 8000 --directory game
# then open http://localhost:8000/
```

Hand the entry in (copies `game/` + `screenshots/` and writes `dossier.json`):

```sh
node main.ts
```

## Layout

- `game/index.html` + `game/style.css` — page, glanceable HUD, twin panels
- `game/src/scenes.js` — the four painted scenes and their difference lists
- `game/src/art.js` — shared canvas painting primitives
- `game/src/main.js` — game state, timer, markers, hints, keyboard, overlays
- `game/src/audio.js` — tiny WebAudio synth (no audio files)
- `main.ts` — entrypoint; writes the dossier via `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game (`?shot=market|reef|train|greenhouse|win|cover`)

Entered for make.fun's [“Make the best spot the difference game” bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400), $100 in USDC.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
