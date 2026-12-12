// Gloamferry — Ledger of Echoes: run state, input, screen flow.
import { starterDeck, rewardPool, RELIC_LIBRARY } from "./cards.js";
import { makeRng, shuffleWith, pickWith } from "./rng.js";
import { generateCrossingMap } from "./map.js";
import { startCombat } from "./combat.js";
import { playCardFromHand, endPlayerTurn, combatOutcome } from "./combat2.js";
import { renderTopBar } from "./render.js";
import { combatScreenHtml, mapScreenHtml } from "./render-screens.js";
import { rewardScreenHtml, restScreenHtml, shopScreenHtml,
         omenScreenHtml, endingScreenHtml, titleScreenHtml } from "./render-reward.js";

const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 20261212);
const state = freshRun(seed);
function freshRun(runSeed) {
  const rng = makeRng(runSeed);
  return { seed: runSeed, rng, hp: 72, maxHp: 72, gold: 60, deck: starterDeck(),
    relics: ["brasskey"], map: generateCrossingMap(rng), row: -1, col: 1,
    screen: "title", foes: [], hand: [], drawPile: [], discardPile: [],
    ledger: [], energy: 3, block: 0, turn: 0, log: [], selectedCard: -1,
    rewardChoices: [], shopChoices: [], lastGold: 0, roomsCleared: 0,
    currentNode: null, doubleEcho: false };
}
function show(html) {
  renderTopBar(state);
  document.getElementById("stage").innerHTML = html;
  bindScreenEvents();
}
function showMap() { state.screen = "map"; show(mapScreenHtml(state)); }
function enterRoom(node) {
  state.currentNode = node; state.row = node.row; state.col = node.col;
  if (node.kind === "fight" || node.kind === "elite" || node.kind === "boss") {
    state.screen = "combat"; startCombat(state, node.foes);
    show(combatScreenHtml(state));
  } else if (node.kind === "rest") { state.screen = "rest"; show(restScreenHtml(state)); }
  else if (node.kind === "shop") {
    state.screen = "shop";
    state.shopChoices = shuffleWith(state.rng, rewardPool()).slice(0, 3);
    show(shopScreenHtml(state));
  } else { state.screen = "omen"; show(omenScreenHtml(state)); }
}
function finishRoom() {
  if (state.currentNode) state.currentNode.done = true;
  state.roomsCleared++;
  if (state.currentNode && state.currentNode.kind === "boss") {
    state.screen = "ending"; show(endingScreenHtml(state, true)); return;
  }
  showMap();
}
function afterCombatAction() {
  const outcome = combatOutcome(state);
  if (outcome === "defeat") { state.screen = "ending"; show(endingScreenHtml(state, false)); return; }
  if (outcome === "victory") {
    if (state.relics.includes("candle")) state.hp = Math.min(state.maxHp, state.hp + 3);
    state.lastGold = state.currentNode.kind === "elite" ? 55 : 30;
    state.gold += state.lastGold;
    if (state.currentNode.kind === "elite") grantRandomRelic();
    if (state.currentNode.kind === "boss") { finishRoom(); return; }
    state.rewardChoices = shuffleWith(state.rng, rewardPool()).slice(0, 3);
    state.screen = "reward"; show(rewardScreenHtml(state)); return;
  }
  show(combatScreenHtml(state));
}
function grantRandomRelic() {
  const missing = RELIC_LIBRARY.filter(r => !state.relics.includes(r.id));
  if (missing.length) state.relics.push(pickWith(state.rng, missing).id);
}
function bindScreenEvents() {
  const stage = document.getElementById("stage");
  stage.querySelectorAll("[data-card]").forEach(el => el.onclick = () => {
    const i = Number(el.dataset.card);
    const living = state.foes.filter(f => f.hp > 0);
    if (living.length === 1) { playCardFromHand(state, i, living[0].slot); state.selectedCard = -1; afterCombatAction(); }
    else { state.selectedCard = state.selectedCard === i ? -1 : i; show(combatScreenHtml(state)); }
  });
  stage.querySelectorAll("[data-foe]").forEach(el => el.onclick = () => {
    if (state.selectedCard >= 0) {
      playCardFromHand(state, state.selectedCard, Number(el.dataset.foe));
      state.selectedCard = -1; afterCombatAction();
    }
  });
  const end = document.getElementById("end-turn");
  if (end) end.onclick = () => { endPlayerTurn(state); state.selectedCard = -1; afterCombatAction(); };
  stage.querySelectorAll("[data-room]").forEach(el => el.onclick = () => {
    const node = state.map.flat().find(n => n.id === el.dataset.room);
    if (node) enterRoom(node);
  });
  stage.querySelectorAll("[data-reward]").forEach(el => el.onclick = () => {
    state.deck.push(state.rewardChoices[Number(el.dataset.reward)]); finishRoom();
  });
  stage.querySelectorAll("[data-shop]").forEach(el => el.onclick = () => {
    if (state.gold >= 45) { state.gold -= 45; state.deck.push(state.shopChoices[Number(el.dataset.shop)]); finishRoom(); }
  });
  const skip = document.getElementById("skip-reward");
  if (skip) skip.onclick = () => { state.gold += 15; finishRoom(); };
  const leave = document.getElementById("leave-shop");
  if (leave) leave.onclick = finishRoom;
  stage.querySelectorAll("[data-choice]").forEach(el => el.onclick = () => {
    const c = el.dataset.choice;
    if (c === "heal") state.hp = Math.min(state.maxHp, state.hp + 18);
    if (c === "gold") state.gold += 40;
    if (c === "relic") { state.hp -= 8; grantRandomRelic(); }
    if (state.hp <= 0) { state.screen = "ending"; show(endingScreenHtml(state, false)); return; }
    finishRoom();
  });
  const start = document.getElementById("start-run");
  if (start) start.onclick = showMap;
  const restart = document.getElementById("restart");
  if (restart) restart.onclick = () => location.search = "?seed=" + (seed + 1);
}
document.addEventListener("keydown", event => {
  if (state.screen !== "combat") return;
  if (event.key === "e" || event.key === "E") { endPlayerTurn(state); afterCombatAction(); }
  const n = Number(event.key);
  if (n >= 1 && n <= state.hand.length) {
    const living = state.foes.filter(f => f.hp > 0);
    if (living.length) { playCardFromHand(state, n - 1, living[0].slot); afterCombatAction(); }
  }
});
// Screenshot states (?shot=cover|map|reward|boss): real game states,
// pre-played so every required element is visible at a glance.
function setupShotState(shot) {
  state.deck = starterDeck().concat(["ember","dredge","choir","second","soulcoin","hull"]);
  state.relics = ["brasskey", "salt", "compass"];
  state.gold = 128; state.hp = 58;
  if (shot === "map") {
    state.map[0][1].done = true; state.map[1][1].done = true;
    state.row = 1; state.col = 1; state.roomsCleared = 2; showMap(); return;
  }
  if (shot === "reward") {
    state.rewardChoices = ["mael", "lastlamp", "echoforge"];
    state.lastGold = 55; state.screen = "reward";
    show(rewardScreenHtml(state)); return;
  }
  const boss = shot === "boss";
  state.currentNode = { kind: boss ? "boss" : "fight", row: boss ? 6 : 2, col: 1 };
  state.row = boss ? 5 : 2;
  state.screen = "combat";
  startCombat(state, boss ? ["drownedking", "fareghost"] : ["widow", "lanternmoth", "eel"]);
  state.hand = ["dredge", "lantern", "choir", "ember", "second"];
  state.energy = 3; state.block = 8;
  state.ledger = [{ cardId: "oar", target: 0 }, { cardId: "tollbell", target: 1 }];
  state.foes[0].hp -= 16; state.foes[0].burn = 3; state.foes[0].answered = 3;
  if (state.foes[1]) { state.foes[1].weak = 2; state.foes[1].hp -= 9; }
  state.log = ["🔔 Toll answered! intent −3.", "♻ Echo rings: Oar Stroke",
               "🔥 Ember Fare → written in the Ledger."];
  show(combatScreenHtml(state));
}
const shot = params.get("shot");
if (shot) setupShotState(shot);
else show(titleScreenHtml(state));
