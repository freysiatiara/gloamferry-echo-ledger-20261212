// Playing cards and resolving foe intents (split from combat.js).
import { CARD_LIBRARY } from "./cards.js";
import { intentAnswerKind } from "./enemies.js";
import { currentIntent, drawCards, beginPlayerTurn } from "./combat.js";

export function damageFoe(state, foe, amount, fromEcho) {
  if (!foe || foe.hp <= 0) return;
  let dmg = Math.max(0, Math.round(amount));
  if (fromEcho && state.relics.includes("salt")) dmg += 2;
  const blocked = Math.min(foe.block, dmg);
  foe.block -= blocked; dmg -= blocked; foe.hp -= dmg;
  foe.lastHit = dmg;
  if (foe.hp <= 0) { foe.hp = 0; state.log.unshift("☠ " + foe.name + " sinks beneath the gloam."); }
}
export function applyCardEffect(state, card, targetSlot, scale, fromEcho) {
  const living = state.foes.filter(f => f.hp > 0);
  const target = state.foes[targetSlot] && state.foes[targetSlot].hp > 0
    ? state.foes[targetSlot] : living[0];
  if (card.damage && target) damageFoe(state, target, card.damage * scale, fromEcho);
  if (card.damageAll) living.forEach(f => damageFoe(state, f, card.damageAll * scale, fromEcho));
  if (card.block) state.block += Math.round(card.block * scale);
  if (card.burn && target) target.burn += Math.round(card.burn * scale);
  if (card.weak && target) target.weak += Math.round(card.weak * scale);
  if (card.weakAll) living.forEach(f => f.weak += Math.round(card.weakAll * scale));
  if (!fromEcho) {
    if (card.draw) drawCards(state, card.draw);
    if (card.energy) state.energy += card.energy;
    if (card.heal) state.hp = Math.min(state.maxHp, state.hp + card.heal);
    if (card.selfDamage) state.hp -= card.selfDamage;
    if (card.doubleEcho) state.doubleEcho = true;
    if (card.goldOnKill && target && target.hp <= 0) state.gold += card.goldOnKill;
  }
}
export function playCardFromHand(state, handIndex, targetSlot) {
  const cardId = state.hand[handIndex];
  const card = CARD_LIBRARY[cardId];
  if (!card || card.cost > state.energy) return false;
  state.energy -= card.cost;
  state.hand.splice(handIndex, 1);
  state.discardPile.push(cardId);
  // Toll Answer: matching the shown intent weakens it before it lands.
  const target = state.foes[targetSlot];
  if (target && target.hp > 0 && intentAnswerKind(currentIntent(target)) === card.kind) {
    target.answered = (target.answered || 0) + 3;
    state.log.unshift("🔔 Toll answered! " + target.name + " intent −3.");
  }
  applyCardEffect(state, card, targetSlot, 1, false);
  state.ledger.push({ cardId, target: targetSlot });
  state.log.unshift(card.icon + " " + card.name + " → written in the Ledger.");
  return true;
}
export function endPlayerTurn(state) {
  state.discardPile.push(...state.hand); state.hand = [];
  for (const foe of state.foes) {
    if (foe.hp <= 0) continue;
    if (foe.burn > 0) { damageFoe(state, foe, foe.burn, false); foe.burn = Math.max(0, foe.burn - 1); }
    if (foe.hp <= 0) continue;
    const intent = currentIntent(foe);
    const value = Math.max(0, intent.value - (foe.answered || 0));
    if (intent.kind === "attack") {
      const raw = Math.max(0, value + foe.strength - foe.weak * 2);
      const blocked = Math.min(state.block, raw);
      state.block -= blocked; state.hp -= (raw - blocked);
      state.log.unshift("⚔ " + foe.name + " hits for " + (raw - blocked) + ".");
    } else if (intent.kind === "hex") {
      state.hp -= value; state.log.unshift("☠ " + foe.name + " hex burns you for " + value + ".");
    } else {
      foe.strength += value; foe.block += value * 2;
      state.log.unshift("▲ " + foe.name + " empowers itself +" + value + ".");
    }
    foe.answered = 0; foe.step++;
    if (foe.weak > 0) foe.weak--;
  }
  if (state.hp > 0 && state.foes.some(f => f.hp > 0)) beginPlayerTurn(state, false);
}
export function combatOutcome(state) {
  if (state.hp <= 0) return "defeat";
  if (state.foes.every(f => f.hp <= 0)) return "victory";
  return null;
}
