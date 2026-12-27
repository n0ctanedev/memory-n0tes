---
title: "Amines — Rule Sheet"
description: "Fast recall for amine classification, preparation, basicity, identification tests and diazonium-salt reactions."
topic: chem
sidebar:
  label: "Rule Sheet"
  order: 8
tags:
  - "Amines"
  - "Amine basicity"
  - "Carbylamine test"
  - "Hinsberg test"
  - "Diazonium salts"
  - "Azo coupling"
  - "Hofmann bromamide"
  - "Gabriel synthesis"
---

import Callout from '@n0ctanedev/starlight-n0ct/components/docs/Callout.astro';

# Amines — Rule Sheet

<Callout title="First check the scope" tone="info">
  CHSE core: nomenclature, classification, structure, preparation, properties, uses, 1°/2°/3° identification and diazonium-salt chemistry. Comparative basicity and named preparation extensions are mapped separately to the applicable entrance syllabus.
</Callout>

## Classification

| Type | Formula | Carbon groups bonded directly to N | Example |
|---|---|---:|---|
| 1° | $\ce{RNH2}$ | 1 | $\ce{C2H5NH2}$ |
| 2° | $\ce{R2NH}$ | 2 | $\ce{(CH3)2NH}$ |
| 3° | $\ce{R3N}$ | 3 | $\ce{(CH3)3N}$ |

Count only the carbon groups directly bonded to nitrogen. $\ce{(CH3)3CNH2}$ is a 1° amine. Benzylamine, $\ce{C6H5CH2NH2}$, is aliphatic; aniline, $\ce{C6H5NH2}$, is aromatic.

## Preparation and carbon count

| Route | Product | Carbon-count rule |
|---|---|---|
| $\ce{RCN ->[LiAlH4][H2O] RCH2NH2}$ | 1° amine | Nitrile carbon retained |
| $\ce{RCONH2 ->[LiAlH4] RCH2NH2}$ | 1° amine | Carbonyl carbon retained |
| $\ce{RCONH2 ->[Br2/NaOH] RNH2}$ | 1° amine | Hofmann degradation removes one carbon |
| $\ce{RNO2 ->[Sn/HCl\ or\ Fe/HCl] RNH2}$ | Amine | Nitro group reduced |
| $\ce{R-X + excess\ NH3}$ | Mainly 1° product | Further alkylation may occur |
| Potassium phthalimide + 1° alkyl halide, then hydrolysis | 1° alkylamine | Gabriel; not aryl halides |

**Hofmann bromamide overall equation**

$\ce{RCONH2 + Br2 + 4NaOH -> RNH2 + Na2CO3 + 2NaBr + 2H2O}$

## Basicity

- Nitrogen lone pair accepts $\ce{H+}$.
- Alkyl +I effect usually raises basicity; aniline is weaker because its lone pair is resonance-delocalised.
- Electron-withdrawing aromatic substituents generally lower aniline basicity; electron-donating substituents can raise it.
- Aqueous methylamine series: $\ce{(CH3)2NH > CH3NH2 > (CH3)3N > NH3}$.
- Never transfer an aqueous basicity order to a gas-phase question. Solvation and steric effects matter.

## Identification tests

| Test | 1° | 2° | 3° |
|---|---|---|---|
| Carbylamine: $\ce{CHCl3 + alc. KOH, heat}$ | Positive; foul isocyanide | Negative | Negative |
| Hinsberg: $\ce{C6H5SO2Cl/NaOH}$ | Sulphonamide soluble in alkali; reprecipitates after acidification | Sulphonamide insoluble in alkali | No sulphonamide; dissolves in dilute acid as ammonium salt |
| $\ce{HNO2}$ | 1° aliphatic: $\ce{N2}$; 1° aromatic: cold diazonium salt | N-nitrosamine | No 1°-type diazotisation response |

## Diazonium salt: temperature gate

$\ce{ArNH2 + NaNO2 + 2HCl ->[273-278\ K] ArN2+Cl- + NaCl + 2H2O}$

| Reagent | Product |
|---|---|
| $\ce{CuCl/HCl}$ | $\ce{ArCl}$ |
| $\ce{CuBr/HBr}$ | $\ce{ArBr}$ |
| $\ce{CuCN/KCN}$ | $\ce{ArCN}$ |
| $\ce{KI}$ | $\ce{ArI}$ |
| $\ce{HBF4, heat}$ | $\ce{ArF}$ |
| $\ce{H3PO2}$ | $\ce{ArH}$ |
| $\ce{H2O, heat}$ | $\ce{ArOH}$ |
| Phenol/aniline, controlled pH | Azo dye, $\ce{Ar-N=N-Ar'}$ |

## Uses — quick recall

- **Aniline / aromatic amines:** dye, pigment, pharmaceutical and rubber-chemical intermediates.
- **Diamines:** hexamethylenediamine + adipic acid gives Nylon-6,6.
- **Diazonium salts:** replaceable synthetic handles for aryl halides, nitriles, phenols, hydrogen and azo dyes.

## Five common traps

1. **Classification:** the degree of an amine depends on N–C bonds, not the degree of the carbon atom.
2. **Benzylamine vs aniline:** only aniline has nitrogen directly attached to the aromatic ring.
3. **Hofmann vs nitrile reduction:** one carbon fewer vs nitrile carbon retained.
4. **Carbylamine:** primary amines only; product is isocyanide $\ce{R-NC}$, not nitrile $\ce{R-CN}$.
5. **Diazotisation:** keep aryl diazonium salts at 0–5 °C; do not treat aliphatic diazonium ions as equally stable.

**Links:** [Full notes](/topics/chem/amines/) · [CHSE written-response bank](/topics/chem/amines/boards-questions/) · [General MCQ](/topics/chem/amines/general-mcq/) · [Named Reactions](/topics/chem/named-reactions/) · [Organic Cheatsheet](/topics/chem/organic-cheatsheet/)
