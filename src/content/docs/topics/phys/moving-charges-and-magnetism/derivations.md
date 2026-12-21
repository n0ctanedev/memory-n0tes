---
title: "Moving Charges and Magnetism — Derivations"
description: "Reproducible derivations for circular-loop fields, Ampere's law, parallel-wire force, current-loop torque and galvanometer."
sidebar:
  label: "Derivations"
  order: 4
---

# Moving Charges and Magnetism — Derivations

These derivations follow the CHSE P4 outcomes and the prescribed Class XII treatment. Each one states its geometry, assumptions and angle convention.

## Magnetic field at the centre of a circular current loop

Consider a circular loop of radius $R$ carrying current $I$. A small element $d\ell$ is at distance $R$ from the centre. The angle between the current element and the line joining it to the centre is $90^\circ$.

From Biot–Savart law,

$
\begin{aligned}
dB&=\frac{\mu_0}{4\pi}\frac{I\,d\ell\sin90^\circ}{R^2}\\
&=\frac{\mu_0 I}{4\pi R^2}\,d\ell.
\end{aligned}
$

Every element produces a field along the same axis at the centre, so the contributions add:

$
\begin{aligned}
B&=\oint dB\\
&=\frac{\mu_0 I}{4\pi R^2}\oint d\ell\\
&=\frac{\mu_0 I}{4\pi R^2}(2\pi R)\\
&=\frac{\mu_0 I}{2R}.
\end{aligned}
$

For $N$ closely wound turns,

$
\boxed{B=\frac{\mu_0NI}{2R}}.
$

## Magnetic field on the axis of a circular loop

At an axial point $P$ a distance $x$ from the centre, the distance from every current element to $P$ is

$
r=\sqrt{R^2+x^2}.
$

The transverse components cancel by symmetry. If $\alpha$ is the angle between the line from the element to $P$ and the axis, then $\cos\alpha=R/r$. The axial component is

$
\begin{aligned}
dB_x&=dB\cos\alpha\\
&=\frac{\mu_0}{4\pi}\frac{I\,d\ell}{r^2}\frac{R}{r}\\
&=\frac{\mu_0IR\,d\ell}{4\pi(R^2+x^2)^{3/2}}.
\end{aligned}
$

Integrating around the loop,

$
\begin{aligned}
B_x&=\oint dB_x\\
&=\frac{\mu_0IR}{4\pi(R^2+x^2)^{3/2}}\oint d\ell\\
&=\frac{\mu_0IR}{4\pi(R^2+x^2)^{3/2}}(2\pi R).
\end{aligned}
$

For $N$ turns,

$
\boxed{B_x=\frac{\mu_0NIR^2}{2(R^2+x^2)^{3/2}}}.
$

At $x=0$, this reduces to the centre-field result.

## Magnetic field near an infinitely long straight wire using Ampere's law

Take a circular Amperian path of radius $r$ centred on the wire. By cylindrical symmetry, $\vec B$ is tangential to the path and has constant magnitude.

$
\begin{aligned}
\oint\vec B\cdot d\vec\ell&=\mu_0I\\
B\oint d\ell&=\mu_0I\\
B(2\pi r)&=\mu_0I.
\end{aligned}
$

Therefore,

$
\boxed{B=\frac{\mu_0I}{2\pi r}}.
$

The field direction follows the right-hand thumb rule.

## Force between two long parallel current-carrying conductors

Let two long parallel conductors separated by distance $d$ carry currents $I_1$ and $I_2$. The magnetic field produced by conductor 1 at conductor 2 is

$
B_1=\frac{\mu_0I_1}{2\pi d}.
$

For a length $L$ of conductor 2 perpendicular to the local field, the magnetic force is $F_{21}=I_2LB_1$:

$
\begin{aligned}
F_{21}&=I_2L\frac{\mu_0I_1}{2\pi d}\\
&=\frac{\mu_0I_1I_2L}{2\pi d}.
\end{aligned}
$

Hence,

$
\boxed{\frac FL=\frac{\mu_0I_1I_2}{2\pi d}}.
$

The right-hand rule shows that same-direction currents attract and opposite-direction currents repel. The forces on the two conductors are equal in magnitude and opposite in direction.

## Torque on a rectangular current-carrying loop

A rectangular coil has $N$ turns, length $l$, breadth $b$, area $A=lb$, and current $I$. It is placed in a uniform magnetic field $B$. Let $\theta$ be the angle between the coil's **normal** and $\vec B$.

The two sides parallel to the field experience zero force. Each of the other two sides experiences force

$
F=NIbB.
$

These forces form a couple. Their perpendicular separation is $l\sin\theta$, so

$
\begin{aligned}
\tau&=F(l\sin\theta)\\
&=NIbB(l\sin\theta)\\
&=NIAB\sin\theta.
\end{aligned}
$

Thus,

$
\boxed{\tau=NIAB\sin\theta}.
$

Define the magnetic dipole moment $\vec m=NIA\,\hat n$, along the coil normal. Then

$
\boxed{\vec\tau=\vec m\times\vec B}.
$

## Current sensitivity of a moving-coil galvanometer

A coil of $N$ turns and area $A$ is placed in a radial magnetic field $B$. For current $I$, the magnetic torque is $NIAB$. If $C$ is the torsional constant and $\theta$ the equilibrium deflection, the restoring torque is $C\theta$.

At equilibrium,

$
\begin{aligned}
NIAB&=C\theta\\
\frac{\theta}{I}&=\frac{NAB}{C}.
\end{aligned}
$

Therefore,

$
\boxed{S_I=\frac{\theta}{I}=\frac{NAB}{C}}.
$

If the galvanometer resistance is $G$, voltage sensitivity is

$
\boxed{S_V=\frac{\theta}{V}=\frac{NAB}{CG}}.
$

## Conversion of a galvanometer into an ammeter

Let the galvanometer resistance be $G$, its full-scale current be $I_g$, and the required ammeter range be $I$. Connect a small shunt resistance $S$ in parallel with the galvanometer. Both parallel branches have the same potential difference:

$
I_gG=(I-I_g)S.
$

Solving for the shunt,

$
\boxed{S=\frac{I_gG}{I-I_g}}.
$

The shunt is small, so the effective resistance of the ammeter is low. An ammeter is connected in series with the circuit branch.

## Conversion of a galvanometer into a voltmeter

Let the required voltmeter range be $V$. Connect a large resistance $R$ in series with the galvanometer. At full-scale deflection, current is $I_g$ and total resistance is $G+R$:

$
\begin{aligned}
V&=I_g(G+R)\\
R&=\frac{V}{I_g}-G.
\end{aligned}
$

Therefore,

$
\boxed{R=\frac{V}{I_g}-G}.
$

The added resistance is large, making the voltmeter's effective resistance high. A voltmeter is connected in parallel across the component.

## Entrance-only derivation — ideal long solenoid

:::caution[Outside CHSE Odisha Board syllabus]
CHSE prescribes the straight solenoid qualitatively. This quantitative derivation is retained for the applicable entrance syllabus only.
:::

For a long solenoid with $n$ turns per unit length carrying current $I$, choose a rectangular Amperian path with one long side of length $\ell$ inside the solenoid and the other outside. For an ideal long solenoid, the outside field is negligible and the inside field is uniform and parallel to the axis.

Ampere's law gives

$
\oint\vec B\cdot d\vec\ell=\mu_0I_{\mathrm{enc}}.
$

The enclosed turns are $n\ell$, so $I_{\mathrm{enc}}=n\ell I$. Therefore,

$
B\ell=\mu_0n\ell I
$

and

$
\boxed{B=\mu_0nI}.
$
