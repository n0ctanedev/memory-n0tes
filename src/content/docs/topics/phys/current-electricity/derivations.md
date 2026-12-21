---
title: "Current Electricity — Derivations"
description: "Derivations for drift current, resistance, resistor networks, cells and Wheatstone balance."
sidebar:
  label: "Derivations"
  order: 4
---

# Current Electricity — Derivations

## 1. Current–drift velocity relation

Consider a wire of cross-section $A$. Let $n$ be the number of free electrons per unit volume and $v_d$ the magnitude of their average drift velocity. In time $dt$, the electrons in a cylindrical slice of length $v_d\,dt$ cross a given section.

Volume crossing the section:

$
dV=Av_d\,dt
$

Number of electrons:

$
dN=nAv_d\,dt
$

Magnitude of charge crossing:

$
dQ=e\,dN=neAv_d\,dt
$

By the definition of current:

$
I=\frac{dQ}{dt}
$

Therefore:

$
\boxed{I=neAv_d}
$

For uniform current density, $J=I/A=nev_d$. Electron drift is opposite to conventional current; this derivation uses magnitudes.

## 2. Resistance of a uniform conductor

For a uniform conductor in its ohmic regime:

$
J=\sigma E
$

For a wire of length $L$ and area $A$, $J=I/A$. The field magnitude for uniform potential gradient is $E=V/L$.

Substitute:

$
\frac IA=\sigma\frac VL
$

Rearrange:

$
V=I\frac{L}{\sigma A}
$

Since $V=IR$ and $\rho=1/\sigma$:

$
\boxed{R=\rho\frac LA}
$

Thus $R$ is proportional to length and inversely proportional to area for fixed material and temperature.

## 3. Equivalent resistance in series

The same current $I$ passes through each series resistor. The total potential drop is:

$
V=V_1+V_2+\cdots+V_n
$

Using Ohm's law:

$
V=IR_1+IR_2+\cdots+IR_n
$

$
V=I(R_1+R_2+\cdots+R_n)
$

Since $V=IR_{\rm s}$:

$
\boxed{R_{\rm s}=R_1+R_2+\cdots+R_n}
$

## 4. Equivalent resistance in parallel

All parallel resistors have the same potential difference $V$. Total current is the sum of branch currents:

$
I=I_1+I_2+\cdots+I_n
$

$
I=\frac V{R_1}+\frac V{R_2}+\cdots+\frac V{R_n}
$

For an equivalent resistance, $I=V/R_{\rm p}$:

$
\frac V{R_{\rm p}}=V\left(\frac1{R_1}+\frac1{R_2}+\cdots+\frac1{R_n}\right)
$

Cancel $V$:

$
\boxed{\frac1{R_{\rm p}}=\frac1{R_1}+\frac1{R_2}+\cdots+\frac1{R_n}}
$

For two resistors, $R_{\rm p}=R_1R_2/(R_1+R_2)$.

## 5. Terminal voltage and internal resistance

A cell of emf $\mathcal E$ and internal resistance $r$ sends current $I$ through external resistance $R$. Kirchhoff's loop rule gives:

$
\mathcal E-IR-Ir=0
$

Therefore:

$
\mathcal E=I(R+r)
$

The terminal voltage is the potential drop across the external load, $V=IR$. Hence:

$
\boxed{V=\mathcal E-Ir}
$

During charging, current enters the positive terminal; the internal drop reverses relative to terminal voltage:

$
\boxed{V=\mathcal E+Ir}
$

## 6. Identical cells in series and parallel

### Series aiding

For $n$ identical cells in series, their emfs and internal resistances add:

$
\mathcal E_{\rm eq}=n\mathcal E,\qquad r_{\rm eq}=nr
$

With external load $R$:

$
\boxed{I=\frac{n\mathcal E}{R+nr}}
$

### Parallel, like polarity

The emf remains that of one cell while the internal resistances are in parallel:

$
\mathcal E_{\rm eq}=\mathcal E
$

$
\frac1{r_{\rm eq}}=\frac1r+\cdots+\frac1r=\frac nr
$

Thus:

$
\boxed{r_{\rm eq}=\frac rn}
$

and:

$
\boxed{I=\frac{\mathcal E}{R+r/n}}
$

## 7. Kirchhoff's junction rule

For a junction in steady state, no net charge accumulates. During time $dt$, charge entering equals charge leaving:

$
\sum I_{\rm in}dt=\sum I_{\rm out}dt
$

Divide by $dt$:

$
\boxed{\sum I_{\rm in}=\sum I_{\rm out}}
$

This is conservation of charge.

## 8. Kirchhoff's loop rule

For a charge $q$ traversing a closed loop, the net change in potential energy after returning to the starting point is zero. Divide the energy equation by $q$; the algebraic sum of potential changes is:

$
\boxed{\sum\Delta V=0}
$

Across a resistor, moving with current gives $-IR$, and moving against it gives $+IR$. Across a cell, negative-to-positive gives $+\mathcal E$, and positive-to-negative gives $-\mathcal E$.

## 9. Wheatstone bridge balance

Let four arms $P,Q,R,S$ form a diamond. At balance no current flows through the galvanometer, so its two junctions have equal potential. Let currents in the two outer branches be $I_1$ and $I_2$.

Equal potential drops from the top junction to the galvanometer junction give:

$
I_1P=I_2R
$

Equal drops from the galvanometer junction to the bottom junction give:

$
I_1Q=I_2S
$

Divide the equations:

$
\boxed{\frac PQ=\frac RS}
$

Equivalently, $PS=QR$. The null condition is independent of source emf and galvanometer resistance in the ideal balanced state.

## 10. Metre bridge — entrance extension

<Callout tone="warning" title="Outside CHSE Odisha Board syllabus">
  Metre bridge is an entrance extension for JEE Main / NEET; it is not a prescribed CHSE P3 theory topic.
</Callout>

A metre bridge has a uniform wire of length $100\,\mathrm{cm}$. If unknown resistance $X$ is in the left gap, known $R$ in the right gap and the null point is $l$ cm from the left end, the wire resistances are proportional to $l$ and $100-l$.

At balance:

$
\frac XR=\frac{l}{100-l}
$

Hence:

$
\boxed{X=R\frac{l}{100-l}}
$

If $X$ and $R$ exchange gaps, the ratio reverses. Read the bridge orientation before using the expression.
