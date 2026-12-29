---
title: "Coordination Compounds — Formula Sheet"
description: "Compact reference for coordination-number, charge-balance, CFT, CFSE and magnetic-moment calculations."
sidebar:
  label: "Formula Sheet"
  order: 7
tags:
  - "Coordination compounds"
  - "Oxidation state"
  - "Coordination number"
  - "Werner theory"
  - "VBT"
  - "CFT"
  - "Crystal field splitting"
  - "CFSE"
  - "Magnetic moment"
  - "Ligands"
  - "Denticity"
  - "Chelation"
  - "Ambidentate ligands"
  - "Isomerism"
---

# Coordination Compounds — Formula Sheet

## Charges and coordination number

- **Complex charge:** $\boxed{q_{\mathrm{complex}}=x+\sum_i n_iq_i}$, where $x$ is the metal oxidation state and $n_iq_i$ is the total charge contribution from ligand $i$.
- **Neutral salt:** $\boxed{\sum q_{\mathrm{cations}}+\sum q_{\mathrm{anions}}=0}$.
- **Coordination number:** $\boxed{\mathrm{CN}=\text{number of directly bonded donor atoms}}$, not the number of ligand molecules.
- For one metal, three bidentate ligands give $\boxed{\mathrm{CN}=3\times2=6}$.

### Ligand charge and denticity recall

The charge examples support complex-charge calculations. Denticity and chelation are entrance-only details beyond the CHSE C5 outline.

| Ligand | Charge | Denticity | Donor note |
|---|---:|---:|---|
| $\ce{NH3}$, $\ce{H2O}$, $\ce{CO}$ | $0$ | 1 | N, O, C respectively |
| $\ce{Cl^-}$, $\ce{F^-}$, $\ce{OH^-}$, $\ce{CN^-}$ | $-1$ | 1 | Cl, F, O, C respectively |
| $\ce{NO2^-}$, $\ce{SCN^-}$ | $-1$ | 1 at a time | Ambidentate; alternative donor atoms |
| en | $0$ | 2 | N,N chelator |
| $\ce{C2O4^{2-}}$ | $-2$ | 2 | O,O chelator |
| dien / trien | $0$ | 3 / 4 | N$_3$ / N$_4$ chelators |
| $\ce{EDTA^{4-}}$ | $-4$ | 6 | N$_2$O$_4$ chelator |

[Full ligand structures and classifications](/topics/chem/coordination-compounds/ligand-sheet/).

## Werner valencies

- Primary valency = oxidation state (ionisable).
- Secondary valency = coordination number (non-ionisable and directional).
- Moles of $\mathrm{AgCl}$ formed by excess $\mathrm{AgNO_3}$ = moles of free chloride ions released per mole of coordination compound.

## CFT energy levels

**Octahedral field**

- $t_{2g}$: each electron contributes $-0.4\Delta_o$.
- $e_g$: each electron contributes $+0.6\Delta_o$.
- $\boxed{\mathrm{CFSE}_{oct}=(-0.4n_{t_{2g}}+0.6n_{e_g})\Delta_o}$.

**Tetrahedral field**

- $e$: each electron contributes $-0.6\Delta_t$.
- $t_2$: each electron contributes $+0.4\Delta_t$.
- $\boxed{\mathrm{CFSE}_{tet}=(-0.6n_e+0.4n_{t_2})\Delta_t}$.
- $\boxed{\Delta_t\approx\frac49\Delta_o}$ for comparable metal/ligand sets.

**Spin state**

- $\boxed{\Delta_o<P}$: weak field; high spin is favoured.
- $\boxed{\Delta_o>P}$: strong field; low spin is favoured.
- Use the comparison only for configurations/geometries in which competing filling patterns exist.

## Magnetic moment

{/* formula-result */}
$
\boxed{\mu_s=\sqrt{n(n+2)}\ \mathrm{BM}}
$


| Unpaired electrons $n$ | $\mu_s$ (BM) |
|---:|---:|
| 0 | 0 |
| 1 | 1.73 |
| 2 | 2.83 |
| 3 | 3.87 |
| 4 | 4.90 |
| 5 | 5.92 |

$\mathrm{BM}$ = Bohr magneton. The formula is the spin-only value; orbital contributions may cause experimental deviations.

## Absorption and colour

{/* formula-result */}
$
\boxed{\Delta E=h\nu=\frac{hc}{\lambda}}
$


- Larger transition energy $\Delta E$ means higher frequency and shorter absorbed wavelength.
- The observed colour is generally complementary to the absorbed colour.
- Ordinary $d$-$d$ transitions require partially occupied $d$-levels; $d^0$ and $d^{10}$ complexes can still be coloured by charge-transfer transitions.

## Coordination-number/geometry reminders

| CN | Common geometry | VBT notation (model) |
|---:|---|---|
| 2 | Linear | $sp$ |
| 4 | Tetrahedral | $sp^3$ |
| 4 | Square planar | $dsp^2$ |
| 6 | Octahedral, inner orbital | $d^2sp^3$ |
| 6 | Octahedral, outer orbital | $sp^3d^2$ |

## Entrance-only formation constants

{/* formula-result */}
$
\boxed{K_1=\frac{[ML]}{[M][L]}}\qquad\boxed{K_2=\frac{[ML_2]}{[ML][L]}}
$


{/* formula-result */}
$
\boxed{\beta_n=K_1K_2\cdots K_n}
$


These are supplementary entrance references; stability constants are not part of the CHSE C5 outline.

[Return to Coordination Compounds notes](/topics/chem/coordination-compounds/)
