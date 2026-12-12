// Rendering: combat stage, hand of cards, energy orb, echo ledger.
import { CARD_LIBRARY, RELIC_LIBRARY } from "./cards.js";
import { intentLabel } from "./enemies.js";
import { currentIntent } from "./combat.js";

export function renderTopBar(state) {
  document.getElementById("run-stats").innerHTML =
    "<span class='stat hp'>❤ " + state.hp + "/" + state.maxHp + "</span>" +
    "<span class='stat gold'>🪙 " + state.gold + " gold</span>" +
    "<span class='stat'>🂠 Deck " + state.deck.length + " cards</span>" +
    "<span class='stat'>🌊 Crossing " + (state.row + 2) + " / 8</span>" +
    "<span class='stat'>🎲 Seed " + state.seed + "</span>";
  document.getElementById("relic-strip").innerHTML = state.relics.map(id => {
    const r = RELIC_LIBRARY.find(x => x.id === id);
    return "<span class='relic' title='" + r.name + ": " + r.text + "'>" + r.icon + " " + r.name + "</span>";
  }).join("");
}
export function cardHtml(cardId, index, state) {
  const c = CARD_LIBRARY[cardId];
  const afford = c.cost <= state.energy;
  const selected = state.selectedCard === index;
  return "<button class='card kind-" + c.kind + (afford ? "" : " unplayable") +
    (selected ? " selected" : "") + "' data-card='" + index + "'>" +
    "<span class='card-cost'>" + c.cost + "</span>" +
    "<span class='card-name'>" + c.name + "</span>" +
    "<span class='card-art'>" + c.icon + "</span>" +
    "<span class='card-kind'>" + c.kind.toUpperCase() + " · " + c.rarity + "</span>" +
    "<span class='card-text'>" + c.text + "</span>" +
    "<span class='card-echo'>♻ echoes next turn</span></button>";
}
export function foeHtml(foe) {
  const intent = currentIntent(foe);
  const answered = foe.answered ? " <b class='answered'>−" + foe.answered + " answered!</b>" : "";
  const statuses = [
    foe.block ? "🛡" + foe.block : "", foe.burn ? "🔥Burn " + foe.burn : "",
    foe.weak ? "💧Weak " + foe.weak : "", foe.strength ? "▲Str +" + foe.strength : "",
  ].filter(Boolean).join(" · ");
  return "<div class='foe" + (foe.hp <= 0 ? " dead" : "") + (foe.boss ? " boss" : "") +
    "' data-foe='" + foe.slot + "' style='--hue:" + foe.hue + "'>" +
    "<div class='intent intent-" + intent.kind + "'>" + intentLabel(intent) + answered + "</div>" +
    "<div class='foe-art'>" + foe.icon + "</div>" +
    "<div class='foe-name'>" + foe.name + "</div>" +
    "<div class='hpbar'><div style='width:" + (100 * foe.hp / foe.maxHp) + "%'></div></div>" +
    "<div class='foe-hp'>❤ " + foe.hp + " / " + foe.maxHp + (statuses ? " · " + statuses : "") + "</div></div>";
}
