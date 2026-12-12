// Combat rules: the Echo Ledger and the Toll Answer.
// ECHO LEDGER — every card you play is written into the Ledger strip;
// at the start of your next turn each Echo rings again at half strength.
// TOLL ANSWER — play a card whose kind answers a foe's shown intent
// (strike⚔ / ward☠ / song▲) and that foe's intent weakens by 3.
import { CARD_LIBRARY } from "./cards.js";
import { ENEMY_LIBRARY, intentAnswerKind } from "./enemies.js";
import { shuffleWith } from "./rng.js";

export function startCombat(state, foeIds) {
  state.foes = foeIds.map((id, i) => {
    const base = ENEMY_LIBRARY[id];
    return { id, slot: i, name: base.name, icon: base.icon, hue: base.hue,
      hp: base.hp, maxHp: base.hp, block: 0, burn: 0, weak: 0, strength: 0,
      cycle: base.cycle, step: 0, boss: !!base.boss };
  });
  state.drawPile = shuffleWith(state.rng, state.deck);
  state.hand = []; state.discardPile = []; state.ledger = [];
  state.block = state.relics.includes("anchor") ? 6 : 0;
  state.turn = 0; state.doubleEcho = false;
  state.log = ["The ferry pushes off. Answer their intents!"];
  beginPlayerTurn(state, true);
}
export function currentIntent(foe) { return foe.cycle[foe.step % foe.cycle.length]; }
export function drawCards(state, count) {
  for (let i = 0; i < count; i++) {
    if (!state.drawPile.length) {
      state.drawPile = shuffleWith(state.rng, state.discardPile);
      state.discardPile = [];
    }
    if (state.drawPile.length && state.hand.length < 10) state.hand.push(state.drawPile.pop());
  }
}
export function beginPlayerTurn(state, first) {
  state.turn++;
  state.energy = 3 + (first && state.relics.includes("brasskey") ? 1 : 0);
  if (!first) state.block = 0;
  ringEchoLedger(state);
  drawCards(state, 5 + (state.relics.includes("compass") ? 1 : 0));
}
function ringEchoLedger(state) {
  const echoes = state.ledger.splice(0);
  for (const entry of echoes) {
    const card = CARD_LIBRARY[entry.cardId];
    const times = state.doubleEcho ? 2 : 1;
    for (let t = 0; t < times; t++) applyCardEffect(state, card, entry.target, 0.5, true);
    state.log.unshift("♻ Echo rings: " + card.name);
  }
  state.doubleEcho = false;
}
