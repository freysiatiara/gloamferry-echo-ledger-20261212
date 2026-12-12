// Reward, rest, shop, omen and ending screens.
import { CARD_LIBRARY, RELIC_LIBRARY } from "./cards.js";
import { cardHtml } from "./render.js";

export function rewardScreenHtml(state) {
  const deckList = state.deck.map(id => CARD_LIBRARY[id].icon + " " + CARD_LIBRARY[id].name).join(" · ");
  return "<section id='reward-screen'><h1>🏆 Room cleared — choose a card for your deck</h1>" +
    "<p class='subtitle'>Gold +" + state.lastGold + " · Your deck grows: pick 1 of 3, or skip for +15 gold.</p>" +
    "<div id='reward-row'>" + state.rewardChoices.map((id, i) =>
      cardHtml(id, i, { energy: 99, selectedCard: -1 }).replace("data-card", "data-reward")).join("") +
    "</div><button id='skip-reward' class='big-btn'>Skip — take 15 gold</button>" +
    "<div id='deck-list'><b>🂠 YOUR DECK (" + state.deck.length + "):</b> " + deckList + "</div></section>";
}
export function restScreenHtml(state) {
  return "<section class='choice-screen'><h1>🔥 A lantern-lit rest</h1>" +
    "<p class='subtitle'>The river hushes. Mend, or sharpen the ledger?</p>" +
    "<button class='big-btn' data-choice='heal'>❤ Heal 18 HP (now " + state.hp + "/" + state.maxHp + ")</button>" +
    "<button class='big-btn' data-choice='gold'>🪙 Dredge up 40 gold</button></section>";
}
export function shopScreenHtml(state) {
  const items = state.shopChoices.map((id, i) => {
    const c = CARD_LIBRARY[id];
    return "<div class='shop-item'>" + cardHtml(id, i, { energy: 99, selectedCard: -1 })
      .replace("data-card", "data-shop") + "<div>🪙 45 gold</div></div>";
  }).join("");
  return "<section id='reward-screen'><h1>🪙 The drowned market</h1>" +
    "<p class='subtitle'>You carry " + state.gold + " gold. Cards cost 45.</p>" +
    "<div id='reward-row'>" + items + "</div>" +
    "<button id='leave-shop' class='big-btn'>Sail on ▸</button></section>";
}
export function omenScreenHtml(state) {
  return "<section class='choice-screen'><h1>❓ An omen in the fog</h1>" +
    "<p class='subtitle'>A voice offers a relic — for a memory. Pay 8 HP, or row past?</p>" +
    "<button class='big-btn' data-choice='relic'>🗝 Take a random relic (−8 HP)</button>" +
    "<button class='big-btn' data-choice='pass'>⛵ Row past, unharmed</button></section>";
}
export function endingScreenHtml(state, won) {
  return "<section class='choice-screen ending'><h1>" +
    (won ? "👑 THE TOLL IS PAID — YOU WIN THE CROSSING!" : "🌊 THE RIVER KEEPS ITS FARE…") + "</h1>" +
    "<p class='subtitle'>Rooms cleared " + state.roomsCleared + " · Deck " + state.deck.length +
    " cards · Relics " + state.relics.length + " · Gold " + state.gold + " · Seed " + state.seed + "</p>" +
    "<button id='restart' class='big-btn'>⛵ New crossing (new seed)</button></section>";
}
export function titleScreenHtml(state) {
  return "<section class='choice-screen'><h1 class='mega'>⛵ GLOAMFERRY</h1>" +
    "<p class='subtitle'>Ledger of Echoes — a roguelike deckbuilder. Every card you play " +
    "echoes next turn; answer enemy intents to weaken them; cross 7 rooms to the Toll-King.</p>" +
    "<button id='start-run' class='big-btn'>▶ Launch the ferry</button></section>";
}
