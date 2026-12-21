---
title: "Moving Charges and Magnetism — Formula Sheet"
description: "Compact reference for magnetic fields, magnetic forces, current loops and moving-coil galvanometers."
sidebar:
  label: "Formula Sheet"
  order: 3
tags:
  - "Biot–Savart law"
  - "Circular current loop"
  - "Ampere circuital law"
  - "Magnetic force"
  - "Parallel conductors"
  - "Magnetic dipole moment"
  - "Moving-coil galvanometer"
  - "Ammeter conversion"
  - "Voltmeter conversion"
---

# Moving Charges and Magnetism — Formula Sheet

## Magnetic field due to current

**Biot–Savart law**

Conditions: current element $I\,d\vec\ell$; field point at displacement $r\hat r$; $\theta$ is the angle between $d\vec\ell$ and $\hat r$.

<!-- formula-result -->
$
\boxed{d\vec B=\frac{\mu_0}{4\pi}\frac{I(d\vec\ell\times\hat r)}{r^2}}
$

Magnitude:

<!-- formula-result -->
$
\boxed{dB=\frac{\mu_0}{4\pi}\frac{I\,d\ell\sin\theta}{r^2}}
$

**Circular coil — centre**

Conditions: $N$ turns, radius $R$, current $I$.

<!-- formula-result -->
$
\boxed{B=\frac{\mu_0NI}{2R}}
$

**Circular coil — axial point**

Conditions: distance $x$ from the centre along the coil axis.

<!-- formula-result -->
$
\boxed{B(x)=\frac{\mu_0NIR^2}{2(R^2+x^2)^{3/2}}}
$

**Infinitely long straight wire**

Conditions: perpendicular distance $r$ from a straight wire carrying current $I$.

<!-- formula-result -->
$
\boxed{B=\frac{\mu_0I}{2\pi r}}
$

**Ampere's circuital law**

<!-- formula-result -->
$
\boxed{\oint\vec B\cdot d\vec\ell=\mu_0I_{\mathrm{enc}}}
$

## Magnetic force

**Magnetic force on a moving charge**

Conditions: charge $q$ moves with velocity $\vec v$ in magnetic field $\vec B$; $\theta$ is between $\vec v$ and $\vec B$.

<!-- formula-result -->
$
\boxed{\vec F_B=q(\vec v\times\vec B)}
$

Magnitude:

<!-- formula-result -->
$
\boxed{F_B=|q|vB\sin\theta}
$

**Lorentz force**

<!-- formula-result -->
$
\boxed{\vec F=q(\vec E+\vec v\times\vec B)}
$

**Force on a straight current-carrying conductor**

Conditions: vector length $\vec\ell$, current $I$, uniform field $\vec B$.

<!-- formula-result -->
$
\boxed{\vec F=I(\vec\ell\times\vec B)}
$

Magnitude:

<!-- formula-result -->
$
\boxed{F=BI\ell\sin\theta}
$

**Force per unit length between long parallel conductors**

Conditions: currents $I_1,I_2$, separation $d$.

<!-- formula-result -->
$
\boxed{\frac FL=\frac{\mu_0I_1I_2}{2\pi d}}
$

Same-direction currents attract; opposite-direction currents repel.

## Current loop

**Magnetic dipole moment**

Conditions: $N$ turns, current $I$, area $A$; direction is along the coil normal by the right-hand rule.

<!-- formula-result -->
$
\boxed{\vec m=NIA\,\hat n}
$

**Torque on a current loop**

Conditions: $\theta$ is the angle between the coil normal and $\vec B$.

<!-- formula-result -->
$
\boxed{\tau=NIAB\sin\theta=mB\sin\theta}
$

Vector form:

<!-- formula-result -->
$
\boxed{\vec\tau=\vec m\times\vec B}
$

**Potential energy**

<!-- formula-result -->
$
\boxed{U=-\vec m\cdot\vec B=-mB\cos\theta}
$

## Moving-coil galvanometer

**Current sensitivity**

Conditions: $N$ turns, coil area $A$, radial field $B$, torsional constant $C$.

<!-- formula-result -->
$
\boxed{S_I=\frac{\theta}{I}=\frac{NAB}{C}}
$

**Voltage sensitivity**

Conditions: galvanometer resistance $G$.

<!-- formula-result -->
$
\boxed{S_V=\frac{\theta}{V}=\frac{NAB}{CG}}
$

**Ammeter conversion — shunt**

Conditions: galvanometer resistance $G$, full-scale current $I_g$, desired ammeter range $I$.

<!-- formula-result -->
$
\boxed{S=\frac{I_gG}{I-I_g}}
$

**Voltmeter conversion — series resistance**

Conditions: galvanometer resistance $G$, full-scale current $I_g$, desired voltmeter range $V$.

<!-- formula-result -->
$
\boxed{R=\frac{V}{I_g}-G}
$

## Entrance-only extension

:::caution[Outside CHSE Odisha Board syllabus]
CHSE prescribes the straight solenoid qualitatively. Use the quantitative solenoid result and charged-particle radius only for the applicable entrance syllabus; do not extend this sheet with cyclotron, velocity-selector or toroid formulas unless a later official syllabus explicitly adds them.
:::

**Ideal long solenoid**

Conditions: long solenoid, $n$ turns per unit length, current $I$.

<!-- formula-result -->
$
\boxed{B=\mu_0nI}
$

**Charged particle moving perpendicular to a uniform magnetic field**

Conditions: speed $v$, mass $m$, charge magnitude $|q|$.

<!-- formula-result -->
$
\boxed{r=\frac{mv}{|q|B}}
$

## Symbols and conventions

- $\mu_0$: permeability of free space; $I$: conventional current; $q$: signed charge; $|q|$: charge magnitude.
- $N$: number of turns; $R$: loop radius; $A$: loop area; $d$: wire separation; $L$: interacting wire length.
- $G$: galvanometer resistance; $I_g$: galvanometer full-scale current; $C$: torsional constant; $\theta$: angle explicitly defined beside each formula.
- Use the angle between the **coil normal** and $\vec B$ for $\tau=NIAB\sin\theta$; if the angle is given between the coil plane and field, convert it before substitution.

[Chapter notes](/topics/phys/moving-charges-and-magnetism/) · [Physics subject formula sheet](/topics/phys/formula-sheet/)
