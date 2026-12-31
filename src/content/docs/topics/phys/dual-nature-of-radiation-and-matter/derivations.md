---
title: "Dual Nature of Radiation and Matter — Derivations"
description: "Energy balance in photoemission, threshold condition, stopping-potential graph and de Broglie wavelength from acceleration."
sidebar:
  label: "Derivations"
  order: 4
topic: phys
---

# Dual Nature of Radiation and Matter — Derivations

## 1. Einstein's photoelectric energy balance

Consider one photon of energy $h\nu$ absorbed by one electron near the metal surface. The electron must first overcome the work function $\phi$. The remaining energy appears as the electron's kinetic energy. For the most energetic emitted electron,

$
h\nu=\phi+K_{\max}
$

Hence,

$
K_{\max}=h\nu-\phi
$

Since the work function is $\phi=h\nu_0$, where $\nu_0$ is the threshold frequency,

$
\boxed{K_{\max}=h(\nu-\nu_0)}
$

An electron stopped by a retarding potential of magnitude $V_s$ loses kinetic energy $eV_s$ before reaching the collector. At the stopping condition,

$
\boxed{eV_s=K_{\max}=h\nu-\phi}
$

The equation describes the energy of the fastest photoelectrons. It does not say that all emitted electrons have this same kinetic energy.

## 2. Threshold frequency and threshold wavelength

At threshold, an electron just escapes with zero maximum kinetic energy:

$
h\nu_0-\phi=0
$

Therefore,

$
\boxed{\nu_0=\frac{\phi}{h}}
$

Using $c=\nu_0\lambda_0$,

$
\boxed{\lambda_0=\frac{c}{\nu_0}=\frac{hc}{\phi}}
$

Thus photoemission requires $\nu\geq\nu_0$, equivalently $\lambda\leq\lambda_0$. Increasing intensity cannot compensate for a frequency below threshold in the ordinary one-photon photoelectric effect.

## 3. Stopping-potential graph

From $eV_s=h\nu-\phi$,

$
V_s=\frac he\nu-\frac{\phi}{e}
$

This has the straight-line form $y=mx+b$ when $V_s$ is plotted vertically against $\nu$:

- Slope: $h/e$.
- Frequency-axis intercept: $\nu_0=\phi/h$.
- Extrapolated potential-axis intercept: $-\phi/e$.

The slope is independent of the emitting metal; the intercept changes when the work function changes. At the threshold frequency, $V_s=0$.

## 4. de Broglie wavelength of a particle accelerated through a potential difference

A particle of charge magnitude $|q|$, initially at rest, gains kinetic energy $K=|q|V$ when accelerated through a potential difference of magnitude $V$. For non-relativistic motion,

$
K=\frac12mv^2=\frac{p^2}{2m}
$

So,

$
p=\sqrt{2mK}=\sqrt{2m|q|V}
$

Using de Broglie's relation $\lambda=h/p$ gives

$
\boxed{\lambda=\frac{h}{\sqrt{2m|q|V}}}
$

For an electron, this reduces to $\lambda(\text{\AA})\approx12.27/\sqrt V$, where $V$ is in volts. This is a non-relativistic result; at sufficiently high accelerating potentials the relativistic momentum must be used.
