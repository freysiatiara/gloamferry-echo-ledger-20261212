// Foes of the drowned river, each with a readable intent cycle.
// intent kinds: attack (strike answers), hex (ward answers),
// buff (song answers) — shown above every foe before it lands.
export const ENEMY_LIBRARY = {
  fareghost: { name: "Fare Ghost", icon: "👻", hp: 34, hue: "#9fd8e8",
    cycle: [{ kind: "attack", value: 8 }, { kind: "hex", value: 2 }, { kind: "attack", value: 11 }] },
  eel: { name: "Glass Eel", icon: "🐍", hp: 26, hue: "#7fe0b2",
    cycle: [{ kind: "attack", value: 6 }, { kind: "attack", value: 6 }, { kind: "buff", value: 3 }] },
  widow: { name: "Widow of Reeds", icon: "🕷️", hp: 44, hue: "#c9a7eb",
    cycle: [{ kind: "hex", value: 3 }, { kind: "attack", value: 13 }, { kind: "buff", value: 4 }] },
  lanternmoth: { name: "Lantern Moth", icon: "🦋", hp: 30, hue: "#ffd98a",
    cycle: [{ kind: "buff", value: 3 }, { kind: "attack", value: 9 }, { kind: "hex", value: 2 }] },
  ferryman: { name: "The First Ferryman", icon: "💀", hp: 120, hue: "#ff9d7a", boss: true,
    cycle: [{ kind: "attack", value: 14 }, { kind: "hex", value: 3 },
            { kind: "attack", value: 18 }, { kind: "buff", value: 5 }] },
  drownedking: { name: "Drowned Toll-King", icon: "👑", hp: 150, hue: "#f2c14e", boss: true,
    cycle: [{ kind: "hex", value: 4 }, { kind: "attack", value: 16 },
            { kind: "buff", value: 6 }, { kind: "attack", value: 22 }] },
};
export function intentLabel(intent) {
  if (intent.kind === "attack") return "⚔ Attack " + intent.value;
  if (intent.kind === "hex") return "☠ Hex +" + intent.value + " Burn";
  return "▲ Empower +" + intent.value;
}
export function intentAnswerKind(intent) {
  return intent.kind === "attack" ? "strike" : intent.kind === "hex" ? "ward" : "song";
}
