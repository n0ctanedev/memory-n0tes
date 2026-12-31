---
title: "Wave Optics — Derivations"
description: "Step-by-step Huygens-wavefront proofs of reflection and refraction, with the Young's double-slit fringe-width derivation isolated as entrance-only support."
sidebar:
  label: "Derivations"
  order: 5
topic: phys
---

# Wave Optics — Derivations

Use rays normal to wavefronts. Angles $i$ and $r$ are measured from the normal to the interface. A wavefront is an equal-phase surface; its successive positions are separated by the distance travelled by the wave in the chosen time interval.

## 1. Law of reflection using Huygens' principle

**Aim:** prove that the angle of incidence equals the angle of reflection.

Let $AB$ be a plane incident wavefront. Point $A$ touches the reflecting surface first. During time $t$, the point $B$ reaches $C$, so

$
BC=vt
$

At the same time, the secondary wavelet from $A$ has radius

$
AD=vt
$

Draw the tangent from $C$ to the secondary wavelet, touching it at $D$. This tangent $CD$ is the reflected wavefront.

In triangles $ABC$ and $ADC$:

- $\angle ABC=\angle ADC=90^\circ$;
- $AC$ is common;
- $BC=AD=vt$.

Therefore the right triangles are congruent (RHS). Their corresponding acute angles are equal:

$
\angle BAC=\angle DCA
$

The incident ray is perpendicular to $AB$, and the reflected ray is perpendicular to $CD$. The angles those rays make with the surface normal are therefore equal:

$
\boxed{i=r}
$

Thus the law of reflection follows from Huygens' wavefront construction.

## 2. Snell's law using Huygens' principle

**Aim:** prove that $n_1\sin i=n_2\sin r$.

A plane incident wavefront $AB$ travels in medium 1 at speed $v_1$ and reaches the boundary at $A$ first. In time $t$, point $B$ reaches $C$:

$
BC=v_1t
$

During the same time, the secondary wavelet from $A$ travels into medium 2 at speed $v_2$ and has radius

$
AE=v_2t
$

The tangent drawn from $C$ to this wavelet is the refracted wavefront. The geometry gives

$
\sin i=\frac{BC}{AC}=\frac{v_1t}{AC}
$

$
\sin r=\frac{AE}{AC}=\frac{v_2t}{AC}
$

Divide the two expressions:

$
\frac{\sin i}{\sin r}=\frac{v_1}{v_2}
$

Using $n_1=c/v_1$ and $n_2=c/v_2$,

$
\frac{v_1}{v_2}=\frac{c/n_1}{c/n_2}=\frac{n_2}{n_1}
$

Hence

$
\boxed{n_1\sin i=n_2\sin r}
$

This is Snell's law. The construction also shows that the refracted wavefront changes spacing because the wave speed changes at the boundary.

## Entrance-oriented derivation: YDSE fringe width

<Callout tone="warning" title="Outside the CHSE derivation requirement">
  CHSE asks for the Young's double-slit fringe-width expression but explicitly says **no derivation**. The following derivation is included only as entrance-exam support; do not treat it as a required CHSE proof.
</Callout>

Let the coherent slits be separated by $d$ and the screen be at distance $D$, where $D\gg d$. At transverse position $y$, the path difference is

$
\Delta=d\sin\theta\approx d\tan\theta=\frac{dy}{D}
$

For a bright fringe of order $n$,

$
\Delta=n\lambda
$

Therefore

$
\frac{dy_n}{D}=n\lambda
$

$
y_n=n\frac{\lambda D}{d}
$

The separation between consecutive bright fringes is

$
\begin{aligned}
\beta&=y_{n+1}-y_n\\
&=(n+1)\frac{\lambda D}{d}-n\frac{\lambda D}{d}
\end{aligned}
$

$
\boxed{\beta=\frac{\lambda D}{d}}
$

The separation between consecutive dark fringes is the same. The derivation uses the small-angle approximation and is not part of the CHSE-required presentation.
