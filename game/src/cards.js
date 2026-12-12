// The card library: every fare, lantern and debt a ferryman can play.
// kind: strike answers attack intents, ward answers hex intents,
// song answers buff intents — the Toll Answer rule (see combat.js).
export const CARD_LIBRARY = {
  oar:      { name: "Oar Stroke", cost: 1, kind: "strike", icon: "🛶", rarity: "starter",
              text: "Deal 7 damage.", damage: 7 },
  lantern:  { name: "Raise Lantern", cost: 1, kind: "ward", icon: "🏮", rarity: "starter",
              text: "Gain 8 Block.", block: 8 },
  tollbell: { name: "Toll Bell", cost: 1, kind: "song", icon: "🔔", rarity: "starter",
              text: "Deal 4. Apply 2 Weak.", damage: 4, weak: 2 },
  ember:    { name: "Ember Fare", cost: 1, kind: "strike", icon: "🔥", rarity: "common",
              text: "Deal 5. Apply 3 Burn.", damage: 5, burn: 3 },
  undertow: { name: "Undertow", cost: 1, kind: "strike", icon: "🌊", rarity: "common",
              text: "Deal 6. Draw 1 card.", damage: 6, draw: 1 },
  fogveil:  { name: "Fog Veil", cost: 1, kind: "ward", icon: "🌫️", rarity: "common",
              text: "Gain 6 Block. Draw 1.", block: 6, draw: 1 },
  debtnote: { name: "Debt Note", cost: 0, kind: "song", icon: "🧾", rarity: "common",
              text: "Gain 1 Energy. Lose 2 HP.", energy: 1, selfDamage: 2 },
  dredge:   { name: "Dredge the Deep", cost: 2, kind: "strike", icon: "⚓", rarity: "uncommon",
              text: "Deal 14 damage.", damage: 14 },
  choir:    { name: "Drowned Choir", cost: 2, kind: "song", icon: "🎶", rarity: "uncommon",
              text: "Deal 5 to ALL foes. 2 Weak.", damageAll: 5, weakAll: 2 },
  hull:     { name: "Iron Hull", cost: 2, kind: "ward", icon: "🛡️", rarity: "uncommon",
              text: "Gain 15 Block.", block: 15 },
  second:   { name: "Second Crossing", cost: 1, kind: "song", icon: "↩️", rarity: "uncommon",
              text: "Draw 2 cards. Gain 1 Energy.", draw: 2, energy: 1 },
  soulcoin: { name: "Soul Coin", cost: 1, kind: "strike", icon: "🪙", rarity: "rare",
              text: "Deal 9. Gain 12 gold on kill.", damage: 9, goldOnKill: 12 },
  lastlamp: { name: "Last Lamp", cost: 2, kind: "ward", icon: "🕯️", rarity: "rare",
              text: "Gain 10 Block. Heal 4 HP.", block: 10, heal: 4 },
  mael:     { name: "Maelstrom Ledger", cost: 3, kind: "strike", icon: "🌀", rarity: "rare",
              text: "Deal 11 to ALL foes.", damageAll: 11 },
  echoforge:{ name: "Echo Forge", cost: 1, kind: "song", icon: "♻️", rarity: "rare",
              text: "Your next Echo rings twice.", doubleEcho: true },
  glass:    { name: "Glass Eel Strike", cost: 0, kind: "strike", icon: "🐍", rarity: "common",
              text: "Deal 4 damage.", damage: 4 },
};
export function starterDeck() {
  return ["oar","oar","oar","oar","lantern","lantern","lantern","lantern",
          "tollbell","tollbell","ember","fogveil"];
}
export function rewardPool() {
  return Object.keys(CARD_LIBRARY).filter(id => CARD_LIBRARY[id].rarity !== "starter");
}
export const RELIC_LIBRARY = [
  { id: "brasskey", icon: "🗝️", name: "Brass Key", text: "+1 Energy on turn 1" },
  { id: "salt", icon: "🧂", name: "Grave Salt", text: "Echoes deal +2" },
  { id: "compass", icon: "🧭", name: "Drowned Compass", text: "Draw +1 each turn" },
  { id: "candle", icon: "🕯️", name: "Stub Candle", text: "Heal 3 after combat" },
  { id: "anchor", icon: "⚓", name: "Pocket Anchor", text: "Start combat with 6 Block" },
];
