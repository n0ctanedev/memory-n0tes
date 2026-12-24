---
title: "Electromagnetic Induction — Derivations"
description: "Reproducible derivations for motional emf, solenoid self-inductance and mutual inductance."
topic: phys
sidebar:
  label: "Derivations"
  order: 4
---

# Electromagnetic Induction — Derivations

The sign convention for induced emf is chosen by the direction of the positive loop normal. The magnitude is non-negative; the algebraic sign carries the direction from Lenz's law.

## 1. Motional emf in a straight rod: $\mathcal E=Blv$

**Assumptions:** a straight conducting rod of length $l$ moves with uniform speed $v$ in a uniform magnetic field $B$. The rod, velocity and field are mutually perpendicular. The rod is part of a closed circuit only when calculating its current.

**Derivation**

A free charge $q$ in the moving rod experiences magnetic force:

$
F_B=qvB
$

Charges separate until the electric force balances the magnetic force:

$
qE=qvB\quad\Rightarrow\quad E=vB
$

The potential difference between the rod's ends is the electric field times the rod length:

$
\mathcal E=El=vBl
$

Therefore,

$
\boxed{|\mathcal E|=Blv}
$

The polarity is determined by $\vec v\times\vec B$ for positive charges. If the rod/velocity/field are not mutually perpendicular, resolve the relevant vector components or use $\mathcal E=\int(\vec v\times\vec B)\cdot d\vec l$.

## 2. Self-inductance of a long solenoid

**Assumptions:** a long solenoid has $N$ turns, length $\ell$, cross-sectional area $A$, and a linear material of permeability $\mu$. End effects and flux leakage are negligible.

**Derivation**

Turns per unit length:

$
n=\frac{N}{\ell}
$

The magnetic field inside a long solenoid is approximately uniform:

$
B=\mu nI=\mu\frac{N}{\ell}I
$

Flux through each turn:

$
\Phi_B=BA=\mu\frac{N}{\ell}IA
$

Flux linkage of all turns:

$
N\Phi_B=\frac{\mu N^2A}{\ell}I
$

By the definition $N\Phi_B=LI$,

$
\boxed{L=\frac{\mu N^2A}{\ell}}
$

Hence, for this ideal solenoid, $L\propto\mu$, $L\propto N^2$, $L\propto A$ and $L\propto1/\ell$.

## 3. Back emf due to self-induction

For a fixed linear coil, flux linkage is proportional to current:

$
N\Phi_B=LI
$

Faraday's law gives:

$
\mathcal E_L=-\frac{d(N\Phi_B)}{dt}
$

Since $L$ is constant for fixed geometry and a linear medium,

$
\boxed{\mathcal E_L=-L\frac{dI}{dt}}
$

The negative sign means the induced emf opposes the current change. If the current is constant, $dI/dt=0$ and the self-induced emf is zero.

## 4. Mutual inductance of two long coaxial solenoids

**Assumptions:** two long coaxial solenoids share a nearly uniform magnetic-field region of area $A_c$ and length $\ell$. Coil 1 has $N_1$ turns and coil 2 has $N_2$ turns. End effects, leakage flux and nonlinear permeability are neglected.

Current $I_1$ in coil 1 produces a field in the shared region:

$
B_1=\mu\frac{N_1}{\ell}I_1
$

Flux through one turn of coil 2:

$
\begin{aligned}
\Phi_{21}&=B_1A_c \\
&=\mu\frac{N_1A_c}{\ell}I_1
\end{aligned}
$

Flux linkage of coil 2:

$
\begin{aligned}
N_2\Phi_{21} \\
&=\mu\frac{N_1N_2A_c}{\ell}I_1
\end{aligned}
$

Using $N_2\Phi_{21}=MI_1$,

$
\boxed{M=\frac{\mu N_1N_2A_c}{\ell}}
$

For the fixed, linear, reciprocal system the mutual inductance is the same when coil labels are interchanged: $M_{12}=M_{21}$.

## 5. Mutual inductance of concentric circular loops when $b\gg a$

**Assumptions:** a large circular loop of radius $b$ carries current $I$; a small loop of radius $a$ is concentric and coplanar with it, with $b\gg a$. The magnetic field from the large loop is approximately uniform across the small loop.

The magnetic field at the centre of the large loop is:

$
B\approx\frac{\mu_0I}{2b}
$

Flux through the small loop:

$
\begin{aligned}
\Phi_{21}\approx B(\pi a^2) \\
&=\frac{\mu_0I\pi a^2}{2b}
\end{aligned}
$

For one-turn loops, $M=\Phi_{21}/I$:

$
\boxed{M\approx\frac{\mu_0\pi a^2}{2b}}
$

The approximation relies on $a/b$ being small. Do not use it for similarly sized loops or arbitrary positions.

## 6. Lenz's law and energy conservation

When an external agent moves a magnet toward a conducting loop, the linked magnetic flux changes. The induced current creates a magnetic field that opposes the change; in the approaching-north-pole case, the near face of the loop becomes north and repels the magnet.

The external agent must therefore do positive work to continue moving the magnet at constant speed. That mechanical work is transferred to electrical energy in the loop and ultimately dissipated as heat (for a resistive loop). If the induced current reinforced the original flux change, the loop would assist the magnet's motion and produce energy without corresponding external work. The opposing direction required by Lenz's law is consistent with conservation of energy.

This is a physical explanation, not an additional algebraic law to memorise separately.
