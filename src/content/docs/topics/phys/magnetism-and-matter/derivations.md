---
title: "Magnetism and Matter — Derivations"
description: "Entrance-scope derivations for bar-magnet dipole fields, torque and magnetic potential energy."
sidebar:
  label: "Derivations"
  order: 4
topic: phys
---

import Callout from '@n0ctanedev/starlight-n0ct/components/docs/Callout.astro';

# Magnetism and Matter — Derivations

<Callout tone="warning" title="Outside CHSE's qualitative-only derivation scope">
  CHSE P5 prescribes the axial/perpendicular bar-magnet fields and magnetic-dipole torque qualitatively. The quantitative derivations below are retained for JEE Main 2027 and NEET UG 2026 practice; do not reproduce them as required CHSE derivations.
</Callout>

## 1. Axial field of a bar magnet

Take a bar magnet with poles $+p_m$ and $-p_m$ at $x=+l$ and $x=-l$. Its magnetic length is $2l$, and its magnetic moment is $m=2lp_m$. Let point $P$ lie on the axial line at distance $r$ from the centre, with $r>l$.

The two pole fields at $P$ are opposite in direction. The resultant magnitude is

$
B_{\mathrm{ax}}=\frac{\mu_0}{4\pi}\left[\frac{p_m}{(r-l)^2}-\frac{p_m}{(r+l)^2}\right]
$

Take a common denominator:

$
\begin{aligned}
B_{\mathrm{ax}}
&=\frac{\mu_0p_m}{4\pi}
\frac{(r+l)^2-(r-l)^2}{(r^2-l^2)^2}\\
&=\frac{\mu_0p_m}{4\pi}
\frac{4rl}{(r^2-l^2)^2}\\
&=\frac{\mu_0}{4\pi}
\frac{2mr}{(r^2-l^2)^2}.
\end{aligned}
$

Thus,

$
\boxed{B_{\mathrm{ax}}=\frac{\mu_0}{4\pi}\frac{2mr}{(r^2-l^2)^2}}
$

The field is along $\vec m$ at an external axial point on the north-pole side.

## 2. Equatorial field of a bar magnet

Let $P$ lie on the perpendicular bisector at distance $r$ from the centre. The distance from either pole to $P$ is $\sqrt{r^2+l^2}$.

The magnitudes of the two pole fields are equal:

$
B_0=\frac{\mu_0}{4\pi}\frac{p_m}{r^2+l^2}
$

By symmetry, the components perpendicular to the magnet axis cancel. The components along the axis add. For each field, the axial component has magnitude $B_0\,l/\sqrt{r^2+l^2}$.

Therefore,

$
\begin{aligned}
B_{\mathrm{eq}}
&=2B_0\frac{l}{\sqrt{r^2+l^2}}\\
&=\frac{\mu_0}{4\pi}
\frac{2p_ml}{(r^2+l^2)^{3/2}}\\
&=\frac{\mu_0}{4\pi}
\frac{m}{(r^2+l^2)^{3/2}}.
\end{aligned}
$

Hence,

$
\boxed{B_{\mathrm{eq}}=\frac{\mu_0}{4\pi}\frac{m}{(r^2+l^2)^{3/2}}}
$

Its direction is opposite to $\vec m$.

## 3. Short-magnet / far-field approximation

For $r\gg l$, use $(r^2-l^2)^2\approx r^4$ and $(r^2+l^2)^{3/2}\approx r^3$.

Axial:

$
\begin{aligned}
B_{\mathrm{ax}}
&\approx \frac{\mu_0}{4\pi}\frac{2mr}{r^4}\\
&=\frac{\mu_0}{4\pi}\frac{2m}{r^3}.
\end{aligned}
$

Equatorial:

$
B_{\mathrm{eq}}\approx\frac{\mu_0}{4\pi}\frac{m}{r^3}
$

At the same far-field distance,

$
\boxed{B_{\mathrm{ax}}:B_{\mathrm{eq}}=2:1}
$

Do not use these approximations close to the magnet.

## 4. Torque on a magnetic dipole

Model the magnet as two poles of strengths $+p_m$ and $-p_m$, separated by $2l$, in a uniform field $\vec B$. The forces on the poles have equal magnitude $p_mB$ and opposite directions. They form a couple.

If $\theta$ is the angle between the magnet's axis and the field, the perpendicular separation of the force lines is $2l\sin\theta$. Therefore,

$
\begin{aligned}
\tau
&=p_mB(2l\sin\theta)\\
&=(2lp_m)B\sin\theta\\
&=mB\sin\theta.
\end{aligned}
$

In vector form,

$
\boxed{\vec\tau=\vec m\times\vec B}
$

The net force is zero in a uniform field. The torque tends to align $\vec m$ with $\vec B$.

## 5. Potential energy and work

The magnetic torque acts to decrease $\theta$. The potential energy change is the negative of the work done by the magnetic torque:

$
dU=mB\sin\theta\,d\theta
$

Choose $U=0$ at $\theta=90^\circ$:

$
\begin{aligned}
U(\theta)
&=\int_{\pi/2}^{\theta}mB\sin\phi\,d\phi\\
&=-mB\cos\theta.
\end{aligned}
$

Thus,

$
\boxed{U=-\vec m\cdot\vec B=-mB\cos\theta}
$

For slow rotation by an external agent from $\theta_1$ to $\theta_2$,

$
\boxed{W_{\mathrm{ext}}=U_2-U_1=mB(\cos\theta_1-\cos\theta_2)}
$

Parallel alignment is stable (minimum potential energy); antiparallel alignment is unstable (maximum potential energy).
