# Modern Espresso on Zuriga E2-S & G2-GBW

A practical, physics-grounded guide to pulling modern high-clarity espresso (Lance Hedrick 2024–2026 principles) on a **fixed 93°C / 9-bar Zuriga E2-S** paired with a **Zuriga G2-GBW** (`54mm` flat steel burrs, `0.1g` grind-by-weight, stepless `1–10` internal ramp dial).

---

## 1. Hardware Constraints & Strengths

| Component | Key Specifications | Practical Implications |
|---|---|---|
| **Zuriga E2-S** | Fixed `93°C` Z2 thick-film heater (`>10×/s` regulation), heated `58mm` group, fixed `9 bar` regulated pump ceiling, no native pre-infusion valve | Zero temperature drop across long pulls (`Allongé` / `Sprover`). Use the official **manual bloom workaround**: pump ON `1–2s` → OFF → wait `5s` → pull. |
| **Zuriga G2-GBW** | `54mm` flat hardened steel burrs (`1,200 RPM`), `0.1g` GBW dosing, stepless `1–10` ramp dial, `~1.5g` total retention (`~1.2g` temp) | Baseline anchored at **`2.2`** (`18.0g`). Purge `1.5–2g` when jumping between Normale and Turbo/Allongé. Always adjust finer while motor runs. |

---

## 2. Your 4 Active Modern Espresso Levers

Since temperature (`93°C`) and maximum pump pressure (`9 bar`) are fixed, modern dial-in relies on four levers:

1. **G2-GBW Grind Dial**: Pressure equals flow × resistance. Grinding coarser drops *effective puck pressure* into the sweet `4–6 bar` range naturally.
2. **Ratio / Yield (Stop by Scale)**: Extending ratio to `1:2.5–1:4.5` unlocks full sweetness on dense light roasts at `93°C` without needing a `96°C` PID.
3. **0.1g GBW Dose**: Dropping from `18.0g` to `16.0–16.5g` creates a shallower, lower-resistance puck that extracts more evenly on `54mm` flats.
4. **Puck Prep & Modifiers**: Deep `0.35mm` WDT, flat level tamp, Zuriga `2s + 5s` manual bloom, and optional **58mm bottom paper filter** to prevent fines clogging.

---

## 3. Modern Espresso Recipe Matrix (Anchored at Baseline `2.2`)

| Style | Ratio Range | Default Yield (`18g`) | Time Output | G2-GBW Offset | Est. Dial (`2.2` Base) | Eff. Pressure |
|---|---|---|---|---|---|---|
| **Modern Espresso** | `1:2.3 – 1:3.0` | `45g` (`1:2.5`) | `22–28s` | `+0.2 to +0.5` | **`2.4 – 2.7`** | `~8–9 bar` |
| **Turbo Shot (9-bar)** | `1:2.5 – 1:3.3` | `54g` (`1:3.0`) | **`12–18s`** | `+1.0 to +1.8` | **`3.2 – 4.0`** | `~4–6 bar*` |
| **Blooming (`2s+5s`)** | `1:2.5 – 1:3.2` | `49g` (`1:2.7`) | `2s+5s+22s` | `-0.1 to +0.2` | **`2.1 – 2.4`** | `Pre-wet → 9 bar` |
| **Allongé** | `1:4.0 – 1:5.5` | `81g` (`1:4.5`) | `25–35s` | `+1.5 to +2.5` | **`3.7 – 4.7`** | `~5–7 bar*` |
| **Sprover** | `1:8.0 – 1:12.0` | `150–180g` (`15–16g` dose) | `40–60s` | `+3.5 to +5.0` | **`5.7 – 7.2`** | `~2–4 bar*` |
| *Normale (Ref)* | `1:1.8 – 1:2.2` | `36g` (`1:2.0`) | `25–30s` | `±0.0` | **`2.2`** | `9 bar` |
| *Ristretto (Ref)* | `1:1.0 – 1:1.5` | `23g` (`1:1.3`) | `22–28s` | `-0.5 to -0.3` | **`1.7 – 1.9`** | `9 bar` |
| *Classic Lungo (Ref)* | `1:2.8 – 1:3.5` | `54g` (`1:3.0`) | `30–35s` | `+0.3 to +0.6` | **`2.5 – 2.8`** | `9 bar` |

---

## 4. Turbo Shots & SOUP on a Fixed 9-Bar Machine

- **Poroelastic Bed Compaction**: Under `9 bar`, fine beds compress quickly. On the Zuriga E2-S, grind slightly coarser than a profiled `6-bar` turbo guide and cut the shot strictly by scale weight.
- **58mm Bottom Paper Filter**: Placing a wet `58mm` paper disc under the puck prevents fines from choking basket holes and sharply lowers astringency.
- **SOUP (`<1 bar`) Note**: True unpressurized SOUP (e.g., OXO Rapid Brewer, lever machines) requires `<1 bar`. On the E2-S, **Sprover (`1:8–1:12`) or Coarse Turbo (`1:3`)** paired with a bottom paper filter and `2s + 5s` manual bloom gets closest in clarity and sweetness.
