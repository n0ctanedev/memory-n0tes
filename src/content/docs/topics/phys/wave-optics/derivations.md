---
title: "Wave Optics — Derivations"
description: "Reproducible Huygens proofs of reflection and refraction, plus separately labelled entrance-exam derivations."
topic: phys
sidebar:
  label: "Derivations"
  order: 4
---

# Wave Optics — Derivations

## 1. Law of reflection using Huygens' principle

**Aim:** prove that the angle of incidence equals the angle of reflection.

Let $AB$ be a plane incident wavefront meeting a plane reflecting surface first at A. Point B reaches C on the surface after time $t$. During this same time the secondary wavelet from A travels a distance $AD=vt$. The reflected wavefront is the tangent CD to the wavelet.

In right triangle $ABC$,

$
\sin i=\frac{BC}{AC}.
$

In right triangle $ADC$,

$
\sin r=\frac{AD}{AC}.
$

Since the two points A and B belong to the same incident wavefront and travel in the same medium, the distances traversed in equal time are equal:

$
AD=BC=vt.
$

Therefore,

$
\sin i=\sin r.
$

For the physical range of angles from $0^\circ$ to $90^\circ$,

$
\boxed{i=r}.
$

The incident ray, reflected ray and normal are coplanar because all geometrical construction lies in the plane of incidence.

## 2. Snell's law using Huygens' principle

**Aim:** prove $n_1\sin i=n_2\sin r$.

Let a plane wavefront travel from medium 1 into medium 2. Point A reaches the boundary first. During time $t$, point B reaches C, while the secondary wavelet emitted at A advances to D in medium 2.

The distance travelled in medium 1 is

$
BC=v_1t.
$

The distance travelled by the secondary wavelet in medium 2 is

$
AD=v_2t.
$

From the geometry of the two right triangles,

$
\sin i=\frac{BC}{AC}=\frac{v_1t}{AC},
\qquad
\sin r=\frac{AD}{AC}=\frac{v_2t}{AC}.
$

Taking their ratio,

$
\frac{\sin i}{\sin r}=\frac{v_1}{v_2}.
$

Since $n_1=c/v_1$ and $n_2=c/v_2$,

$
\frac{v_1}{v_2}=\frac{n_2}{n_1}.
$

Rearranging gives

$
\boxed{n_1\sin i=n_2\sin r}.
$

The frequency remains unchanged at the stationary interface; the wave speed and wavelength change in accordance with the medium.

## 3. Phase difference and path difference

One complete wavelength corresponds to a phase change of $2\pi$. A path difference $\Delta x$ therefore corresponds to

$
\phi=\frac{2\pi}{\lambda}\Delta x.
$

For constructive interference, the phase difference is an integer multiple of $2\pi$:

$
\phi=2m\pi
\quad\Longrightarrow\quad
\boxed{\Delta x=m\lambda}.
$

For destructive interference, the phase difference is an odd multiple of $\pi$:

$
\phi=(2m+1)\pi
\quad\Longrightarrow\quad
\boxed{\Delta x=\left(m+\frac12\right)\lambda}.
$

## 4. Young's double-slit fringe width — entrance extension

<Callout tone="warning" title="Not a CHSE Board derivation">
  The CHSE syllabus specifies the fringe-width expression and explicitly says “No derivation”. The following proof is provided only for entrance preparation.
</Callout>

Let two coherent slits be separated by $d$, with a screen at distance $D$ where $D\gg d$. A point P is at transverse distance $y$ from the central axis. For small angles,

$
\Delta x=d\sin\theta\approx d\tan\theta=\frac{dy}{D}.
$

A bright fringe occurs when $\Delta x=m\lambda$:

$
\frac{dy_m}{D}=m\lambda
\quad\Longrightarrow\quad
y_m=\frac{m\lambda D}{d}.
$

The separation of consecutive bright fringes is

$
\beta=y_{m+1}-y_m
=\frac{(m+1)\lambda D}{d}-\frac{m\lambda D}{d}.
$

Hence

$
\boxed{\beta=\frac{\lambda D}{d}}.
$

The distance between successive dark fringes is the same.

## 5. Resultant intensity of two coherent waves — entrance extension

Let the electric fields be

$
E_1=E_{01}\cos\omega t,
\qquad
E_2=E_{02}\cos(\omega t+\phi).
$

The time-averaged intensity is proportional to the time average of the square of the resultant field:

$
I\propto\left\langle(E_1+E_2)^2\right\rangle.
$

Using $\langle\cos^2\omega t\rangle=1/2$ and the phase relation for the cross term gives

$
I=I_1+I_2+2\sqrt{I_1I_2}\cos\phi.
$

For maxima, $\cos\phi=1$; for minima, $\cos\phi=-1$:

$
\boxed{I_{\max}=(\sqrt{I_1}+\sqrt{I_2})^2},
\qquad
\boxed{I_{\min}=(\sqrt{I_1}-\sqrt{I_2})^2}.
$

