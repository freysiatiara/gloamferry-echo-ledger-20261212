# STATUS — Gloamferry: Ledger of Echoes

Bounty: best-roguelike-deckbuilder-game-20261212-1600 ($100, 50 paid, blind 4 rounds)
Gate: screenshots 3–4, ≤256 KiB, long side ≤1280, short side ≥480; dossier ≤1.5 MiB.

## Adu ide panel (sebelum build, 12 Des 2026)
- GLM 5.3 Flash crowllm `glm-5.3-flash:free`: DOWN (HTTP 503). K2 Horizon crowllm: 429.
- GLM 5.3 Flash hcnsec (fallback wajib): "Tollkeeper" — bayar HP untuk kartu, Ghost Rail:
  kartu yang dimainkan meninggalkan echo ticket yang replay turn berikut.
- step-5 hcnsec: timeout 90s, tanpa jawaban.
- Qwen3.8-27B hcnsec: "Harrowlight/Countersong" — ikon cermin di samping intent musuh,
  kartu rhythm-shift menjawab intent sebelum mendarat.
- Pemenang sintesis (ditulis fresh, bukan tempelan): ferryman sungai tenggelam +
  **Echo Ledger** (echo replay setengah kekuatan, terlihat sebagai strip) +
  **Toll Answer** (kind kartu menjawab intent ⚔/☠/▲, intent −3). Alasan: kedua
  mekanisme terbaca dalam satu screenshot combat (cover), tema original, dan
  menjawab kriteria judge 1–2 langsung (deck/hand/energy/intents/map + combo plan).

## Checklist deliverables
- [x] main.ts root (Node, buildDossier, caps scorer)
- [x] vendor/makefun-game.ts dari kit, unchanged
- [x] game/ static offline (index.html + style.css + src/*.js, tanpa network)
- [x] README link bounty + 3 badge; LICENSE MIT
- [ ] screenshots 4 (cover combat, map, reward+deck, boss) ≤256 KiB 1280x800
- [ ] main.ts dua run byte-identical
- [ ] repo publik + About (homepage + topik makefun)
- [ ] preflight + kit check + submit + verifikasi live
