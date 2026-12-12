// The crossing map: branching rooms that end a run at the Toll-King.
import { pickWith } from "./rng.js";
export const ROOM_KINDS = {
  fight: { icon: "⚔️", label: "Fight" }, elite: { icon: "💀", label: "Elite" },
  rest: { icon: "🔥", label: "Rest" }, shop: { icon: "🪙", label: "Shop" },
  event: { icon: "❓", label: "Omen" }, boss: { icon: "👑", label: "TOLL-KING" },
  start: { icon: "⛵", label: "Launch" },
};
export function generateCrossingMap(rng) {
  const rows = [];
  const plan = [["fight","fight","event"],["fight","shop","fight"],
    ["elite","fight","rest"],["fight","event","fight"],
    ["rest","elite","shop"],["fight","fight","elite"]];
  plan.forEach((kinds, r) => {
    rows.push(kinds.map((kind, c) => ({
      id: r + "-" + c, row: r, col: c, kind, done: false,
      foes: kind === "elite" ? ["widow","lanternmoth"]
        : kind === "fight" ? [pickWith(rng, ["fareghost","eel","lanternmoth"]),
                              pickWith(rng, ["eel","fareghost"])] : [],
    })));
  });
  rows.push([{ id: "boss", row: 6, col: 1, kind: "boss", done: false, foes: ["drownedking","fareghost"] }]);
  return rows;
}
export function reachableRooms(map, currentRow, currentCol) {
  if (currentRow < 0) return map[0].map(n => n.id);
  const next = map[currentRow + 1] || [];
  return next.filter(n => Math.abs(n.col - currentCol) <= 1).map(n => n.id);
}
