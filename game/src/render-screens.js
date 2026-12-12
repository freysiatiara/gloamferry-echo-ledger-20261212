// Screens: combat, crossing map, card reward, rest/shop/omen, endings.
import { CARD_LIBRARY, RELIC_LIBRARY } from "./cards.js";
import { ROOM_KINDS, reachableRooms } from "./map.js";
import { cardHtml, foeHtml } from "./render.js";

export function combatScreenHtml(state) {
  const ledger = state.ledger.length
    ? state.ledger.map(e => "<span class='echo-chip'>♻ " + CARD_LIBRARY[e.cardId].icon +
        " " + CARD_LIBRARY[e.cardId].name + "</span>").join("")
    : "<span class='echo-empty'>play cards — they echo here next turn</span>";
  return "<section id='combat-screen'>" +
    "<div id='foe-row'>" + state.foes.map(foeHtml).join("") + "</div>" +
    "<div id='ledger-strip'><b>📖 ECHO LEDGER</b> " + ledger + "</div>" +
    "<div id='player-row'>" +
      "<div id='ferryman'><div class='ferry-art'>⛵</div><div>The Ferryman</div>" +
      "<div class='foe-hp'>❤ " + state.hp + "/" + state.maxHp + " · 🛡 Block " + state.block + "</div></div>" +
      "<div id='energy-orb'><span id='energy-now'>" + state.energy + "</span><small>ENERGY</small></div>" +
      "<div id='pile-counts'>🂠 Draw pile <b>" + state.drawPile.length + "</b><br>" +
      "🗑 Discard <b>" + state.discardPile.length + "</b><br>Turn <b>" + state.turn + "</b></div>" +
      "<div id='combat-log'>" + state.log.slice(0, 4).map(l => "<div>" + l + "</div>").join("") + "</div>" +
      "<button id='end-turn'>END TURN ▸</button></div>" +
    "<div id='hand-row'>" + state.hand.map((id, i) => cardHtml(id, i, state)).join("") + "</div>" +
    "</section>";
}
export function mapScreenHtml(state) {
  const reach = reachableRooms(state.map, state.row, state.col);
  const rows = state.map.slice().reverse().map(row =>
    "<div class='map-row'>" + row.map(node => {
      const kind = ROOM_KINDS[node.kind];
      const cls = node.done ? "done" : reach.includes(node.id) ? "reachable" : "locked";
      return "<button class='map-node " + cls + " kind-" + node.kind + "' data-room='" + node.id + "'" +
        (cls === "reachable" ? "" : " disabled") + "><span class='map-icon'>" + kind.icon +
        "</span><span>" + kind.label + "</span></button>";
    }).join("") + "</div>").join("");
  return "<section id='map-screen'><h1>🗺 The Crossing — choose your next room</h1>" +
    "<p class='subtitle'>Every road ends at the Drowned Toll-King. Elites guard relics; rests mend the hull.</p>" +
    rows + "<div class='map-legend'>⚔ Fight · 💀 Elite (relic) · 🔥 Rest · 🪙 Shop · ❓ Omen · 👑 Boss ends the run</div></section>";
}
