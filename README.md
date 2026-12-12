# gloamferry-echo-ledger-20261212

## ⛵ Gloamferry — Ledger of Echoes

A roguelike deckbuilder: ferry the dead across a drowned river, one card at a time.

**Bounty:** https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/freysiatiara/gloamferry-echo-ledger-20261212/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/freysiatiara/gloamferry-echo-ledger-20261212/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

## The two signature mechanics

- **♻ Echo Ledger** — every card you play is written into the Ledger strip; at the
  start of your next turn each Echo rings again at half strength. Deckbuilding is
  deciding what haunts you next turn.
- **🔔 Toll Answer** — foes show their intent (⚔ attack / ☠ hex / ▲ empower).
  Play a card whose kind answers it (strike / ward / song) and that intent weakens
  by 3 before it lands.

## The run

Branching map of 7 rows — fights, elites (relics), rests, a drowned market, omens —
ending at the Drowned Toll-King. 16-card library with rarities, 5 relics, statuses
(Burn/Weak/Block/Strength), seeded runs (`?seed=`), keyboard (1–5, E) and mouse.

## Play

```sh
node serve.ts          # http://localhost:8080
```

Static files under `game/`, no build step, no network requests. `main.ts` hands the
game in: it copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
with the kit's `buildDossier`.
