---
title: "Electrochemistry — Derivations"
description: "Nernst equation, cell EMF and Gibbs energy, equilibrium constant, conductivity and Kohlrausch applications."
sidebar:
  label: "Derivations"
  order: 3
---

# Electrochemistry · Derivations

## Obtain the Nernst equation from Gibbs energy.

For a cell reaction transferring $n$ electrons:

$
\Delta G=\Delta G^\circ+RT\ln Q.
$

For a reversible electrochemical cell:

$
\Delta G=-nFE,\qquad \Delta G^\circ=-nFE^\circ.
$

Substitute:

$
-nFE=-nFE^\circ+RT\ln Q.
$

Rearranging:

$
\boxed{E=E^\circ-\frac{RT}{nF}\ln Q}.
$

At 298 K, converting natural logarithm to base 10 gives:

$
\boxed{E=E^\circ-\frac{0.0591}{n}\log_{10}Q}.
$

The reaction quotient must be written for the balanced overall cell reaction. Activities of pure solids and liquids are unity and are omitted.

## Derive the relation between standard EMF and equilibrium constant.

At equilibrium, $\Delta G=0$ and $Q=K$. From $\Delta G=\Delta G^\circ+RT\ln Q$:

$
0=\Delta G^\circ+RT\ln K.
$

Therefore:

$
\Delta G^\circ=-RT\ln K.
$

Since $\Delta G^\circ=-nFE^\circ_{\mathrm{cell}}$:

$
-nFE^\circ_{\mathrm{cell}}=-RT\ln K.
$

Hence:

$
\boxed{E^\circ_{\mathrm{cell}}=\frac{RT}{nF}\ln K}.
$

At 298 K:

$
\boxed{\log_{10}K=\frac{nE^\circ_{\mathrm{cell}}}{0.0591}}.
$

## Obtain the expression for conductivity using a conductivity cell.

For a uniform solution column of length $l$ and cross-sectional area $A$:

$
R=\rho\frac{l}{A},
$

where $\rho$ is resistivity. Taking reciprocals:

$
G=\frac{1}{R}=\frac{1}{\rho}\frac{A}{l}.
$

Since $\kappa=1/\rho$:

$
G=\kappa\frac{A}{l}.
$

Therefore:

$
\boxed{\kappa=G\frac{l}{A}}.
$

The ratio $l/A$ is the cell constant. Its unit is reciprocal length; choose units consistent with the conductivity unit.

## Obtain the relation between molar conductivity and conductivity.

Molar conductivity is the conductance contribution of the volume containing one mole of electrolyte. If concentration $c$ is in mol L$^{-1}$, that volume is $1000/c$ cm$^3$.

For conductivity $\kappa$ in S cm$^{-1}$:

$
\Lambda_m=\kappa\frac{1000}{c}.
$

Thus:

$
\boxed{\Lambda_m=\frac{1000\kappa}{c}}.
$

## Apply Kohlrausch's law to obtain the limiting conductivity of a weak electrolyte.

At infinite dilution, the limiting molar conductivity is the sum of independent ionic contributions. For acetic acid:

$
\Lambda_m^\circ(\ce{CH3COOH})
=\lambda^\circ_{\ce{H+}}+\lambda^\circ_{\ce{CH3COO-}}.
$

Use strong electrolytes to eliminate common ions:

$
\Lambda_m^\circ(\ce{HCl})
=\lambda^\circ_{\ce{H+}}+\lambda^\circ_{\ce{Cl-}},
$

$
\Lambda_m^\circ(\ce{CH3COONa})
=\lambda^\circ_{\ce{CH3COO-}}+\lambda^\circ_{\ce{Na+}},
$

$
\Lambda_m^\circ(\ce{NaCl})
=\lambda^\circ_{\ce{Na+}}+\lambda^\circ_{\ce{Cl-}}.
$

Add the first two and subtract the third:

$
\boxed{
\begin{aligned}
\Lambda_m^\circ(\ce{CH3COOH})
&=\Lambda_m^\circ(\ce{HCl})\\
&\quad+\Lambda_m^\circ(\ce{CH3COONa})\\
&\quad-\Lambda_m^\circ(\ce{NaCl}).
\end{aligned}
}
$

Once $\Lambda_m^\circ$ is known, a weak electrolyte's degree of dissociation at concentration $c$ is:

$
\boxed{\alpha=\frac{\Lambda_m}{\Lambda_m^\circ}}.
$

## Derive the mass deposited using Faraday's first law.

The total charge passed is:

$
Q=It.
$

One mole of electrons carries charge $F$. If the electrode reaction requires $n$ moles of electrons per mole of product, the moles of product formed are:

$
n_{\mathrm{product}}=\frac{Q}{nF}.
$

Multiplying by molar mass $M$:

$
m=M\frac{Q}{nF}.
$

Therefore:

$
\boxed{m=\frac{MIt}{nF}}.
$

Use the balanced electrode half-reaction to determine $n$. For a gas, convert electron equivalents into moles of gas using its half-reaction stoichiometry.
