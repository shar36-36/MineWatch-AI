# MineWatch AI – Environmental Monitoring Report  

**Region:** Singrauli Mining Region, India  
**Period:** 06 Mar 2020 → 05 Mar 2025  
**Model:** U‑Net ResNet34 Advanced  

---

## 1. Executive Summary  
The model predicts that **219.71 km²** (≈ 44.6 % of the 493.09 km² valid area) changed between 2020 and 2025. The dominant net shifts are a **loss of 86.47 km² of agriculture** and a **gain of 89.41 km² of barren land**. Water (+4.30 km²), roads (+1.81 km²) and forest (+1.67 km²) also increased, while background decreased by 10.66 km². **46.74 km²** of the newly predicted barren area (101.25 km²) is attributed to a vegetation‑to‑barren transition (46.16 % of new barren). All figures are experimental model outputs; they have not been independently validated.

---

## 2. Study Area and Methodology  
- **Valid area:** 493.09 km² of common valid pixels across both Sentinel-2 images.  
- **Change detection:** Pixel‑wise classification for 2020 and 2025 using the U‑Net ResNet34 model trained on the LoveDA dataset.  
- **Performance on LoveDA:** mIoU = 48.37 %, pixel accuracy = 67.81 %; barren‑class IoU = 27.72 %.  
- **Outputs:** Per‑class area for each date, net change (2025 – 2020), and a derived gross transition estimate for vegetation → barren.

---

## 3. Key Predicted Land‑Cover Changes  

| Class | 2020 (km²) | 2025 (km²) | Net Δ (km²) |
|-------|-----------|-----------|------------|
| Agriculture | 242.55 | 156.08 | **‑86.47** |
| Barren | 26.59 | 116.00 | **+89.41** |
| Water | 31.31 | 35.61 | **+4.30** |
| Road | 0.64 | 2.45 | **+1.81** |
| Forest | 0.15 | 1.82 | **+1.67** |
| Background | 191.78 | 181.12 | **‑10.66** |
| Building | 0.08 | 0.02 | **‑0.05** |

- **New barren area:** 101.25 km² (gross transition from non-barren to barren land).  
- **Vegetation‑to‑barren gross transition:** 46.74 km², representing **46.16 %** of the newly predicted barren land.

---

## 4. Potential Environmental Concerns (Experimental Inference)  
- **Agricultural loss** (‑86 km²) may affect local land‑use patterns.  
- **Barren expansion** (+89 km²) could increase surface exposure and erosion potential.  
- **Water‑area increase** (+4.30 km²) suggests a possible change in surface water extent requiring verification.  
- **Road growth** (+1.81 km²) warrants independent verification before connectivity or habitat impacts are inferred.  
- **Forest gain** (+1.67 km²) is modest relative to overall vegetation loss.

These points are derived solely from the predicted class areas; no causal attribution is made.

---

## 5. Verification Priority  
The system assigns a **HIGH** verification priority based on a prototype heuristic (change ≥ 30 % of valid area). This label does **not** represent a confirmed environmental risk.

---

## 6. Recommended Actions (Affordable First)  
1. **Independent Sentinel‑2 validation** – compute class‑wise agreement between the model output and an alternative change‑detection workflow for the same dates.  
2. **High‑resolution optical or SAR cross‑check** – use PlanetScope, Maxar, or Sentinel‑1 data to verify road and barren expansions.  
3. **Targeted field visits** – sample a subset of the 46.74 km² vegetation‑to‑barren hotspots to identify actual land‑use (e.g., mining, fallow, natural exposure).  
4. **Stakeholder interviews** – gather qualitative information from local farmers about observed agricultural changes.  

Prioritize freely available satellite data. Commercial imagery and field surveys may involve additional costs.

---

## 7. Model Limitations  
- Validation on LoveDA shows **limited overall segmentation performance** (mIoU ≈ 48 %, accuracy ≈ 68 %) and **low barren‑class IoU** (≈ 28 %).  
- No independent validation on the Sentinel‑2 imagery used for this region; domain shift and seasonal variation may affect results.  
- The **barren** class aggregates all bare surfaces and cannot differentiate mining from other bare land.  
- **Vegetation** combines forest and agriculture, obscuring ecosystem‑specific dynamics.  
- Background class changes are ambiguous.

Consequently, the numbers should be treated as experimental indicators.

---

## 8. Conclusion  
The model indicates substantial land‑cover dynamics in Singrauli, particularly a predicted net agricultural decline and net barren-land expansion. While the **HIGH** verification flag highlights the magnitude, the underlying uncertainties require independent satellite validation and limited ground truthing before any operational decisions are taken.

---

*AI-generated environmental report reviewed and corrected
for numerical consistency and scientific interpretation.
All findings remain experimental and require independent
validation.*
