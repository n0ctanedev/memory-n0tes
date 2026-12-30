---
title: "Electromagnetic Waves — Derivations"
description: "Displacement current, capacitor-field consistency, electromagnetic-wave speed and the electric-to-magnetic field relation."
topic: phys
sidebar:
  label: "Derivations"
  order: 4
---

# Electromagnetic Waves — Derivations

The CHSE syllabus asks for the basic idea of displacement current and a qualitative account of electromagnetic-wave characteristics. The first derivation below explains Maxwell's capacitor argument. The remaining standard results are placed after it as supporting / entrance-level results so that the Board scope is not overstated.

## 1. Displacement current between the plates of a charging capacitor

Consider an ideal parallel-plate capacitor with plate area $A$, plate separation $d$, and charge $Q(t)$ on either plate. Ignore fringing and assume vacuum between the plates.

The electric field between the plates is approximately uniform:

$
E=\frac{Q}{\varepsilon_0A}
$

Electric flux through a flat surface parallel to the plates is

$
\Phi_E=EA
$

Substitute the field:

$
\begin{aligned}
\Phi_E&=\frac{Q}{\varepsilon_0A}\,A\\
&=\frac{Q}{\varepsilon_0}
\end{aligned}
$

Maxwell defined the displacement current in vacuum as

$
I_d=\varepsilon_0\frac{d\Phi_E}{dt}
$

Differentiate the flux with respect to time:

$
\begin{aligned}
I_d&=\varepsilon_0\frac{d}{dt}
\left(\frac{Q}{\varepsilon_0}\right)\\
&=\frac{dQ}{dt}
\end{aligned}
$

The conduction current in the wire is $I_c=dQ/dt$. Hence

$
\boxed{I_d=I_c}
$

**Meaning:** the displacement-current contribution through the capacitor gap matches the wire current during charging. It does not represent electrons crossing the dielectric gap. This equality removes the artificial dependence of Ampere's law on which spanning surface is chosen.

**Assumptions:** ideal parallel plates, negligible fringing, vacuum gap, and a sufficiently simple quasi-static charging description for the plate field to be treated as uniform.

## 2. Speed of an electromagnetic wave in vacuum

For a plane electromagnetic wave in vacuum, Maxwell's equations lead to the wave equation for either field component. In one spatial dimension, the electric-field component obeys

$
\frac{\partial^2 E_y}{\partial x^2} =\mu_0\varepsilon_0\frac{\partial^2 E_y}{\partial t^2}
$

Compare with the standard one-dimensional wave equation

$
\frac{\partial^2 \psi}{\partial x^2}=\frac{1}{v^2}\frac{\partial^2\psi}{\partial t^2}
$

Therefore,

$
\frac1{v^2}=\mu_0\varepsilon_0
$

and

$
\boxed{c=\frac1{\sqrt{\mu_0\varepsilon_0}}}
$

The numerical value is approximately $3.0\times10^8\,\mathrm{m\,s^{-1}}$. This is a standard Maxwell result, included for physical context; it is not a long derivation required by the CHSE chapter description.

## 3. Relation between electric- and magnetic-field amplitudes

Take a plane wave travelling in the $+x$ direction:

$
\vec E=E_0\sin(kx-\omega t)\,\hat y
$

$
\vec B=B_0\sin(kx-\omega t)\,\hat z
$

Use Faraday's law in differential form:

$
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}
$

The $z$ component of the curl on the left is

$
\begin{aligned}
(\nabla\times\vec E)_z&=\frac{\partial E_y}{\partial x} \\
&=kE_0\cos(kx-\omega t)
\end{aligned}
$

The right side is

$
-\frac{\partial B_z}{\partial t}=\omega B_0\cos(kx-\omega t)
$

Equating the corresponding components gives

$
kE_0=\omega B_0
$

Since the phase speed is $v=\omega/k$,

$
\boxed{\frac{E_0}{B_0}=v}
$

In vacuum $v=c$, so $E_0/B_0=c$. The two field components have the same phase factor and are therefore in phase.

## 4. Speed in a linear, isotropic medium

For a uniform, linear, isotropic medium with permittivity $\varepsilon$ and permeability $\mu$, the electromagnetic wave equation gives

$
\boxed{v=\frac1{\sqrt{\mu\varepsilon}}}
$

With relative parameters $\varepsilon_r=\varepsilon/\varepsilon_0$ and $\mu_r=\mu/\mu_0$,

$
\boxed{v=\frac{c}{\sqrt{\mu_r\varepsilon_r}}}
$

For a non-magnetic dielectric, $\mu_r\approx1$, so $v\approx c/\sqrt{\varepsilon_r}$. This is an ideal transparent-medium relation; absorption and dispersion can make a material's refractive index frequency-dependent.

## 5. Energy density and intensity of a plane wave — entrance extension

For a plane electromagnetic wave in vacuum, the instantaneous electric and magnetic energy densities are

$
\begin{gathered}
u_E=\frac12\varepsilon_0E^2,\qquad \\
u_B=\frac{B^2}{2\mu_0}
\end{gathered}
$

Because $E=cB$ and $c^2=1/(\mu_0\varepsilon_0)$,

$
\begin{aligned}
u_B&=\frac{B^2}{2\mu_0}\\
&=\frac{\varepsilon_0c^2B^2}{2}\\
&=\frac12\varepsilon_0E^2\\
&=u_E
\end{aligned}
$

Thus the electric and magnetic contributions are equal:

$
\boxed{u=u_E+u_B=\varepsilon_0E^2=\frac{B^2}{\mu_0}}
$

For a sinusoidal wave, the cycle-averaged intensity (average energy crossing unit area per unit time) is

$
\boxed{\begin{aligned}
I&=\frac12\varepsilon_0cE_0^2 \\
&=\frac{cB_0^2}{2\mu_0}
\end{aligned}}
$

This result is supplied for entrance-exam practice; it is beyond the CHSE chapter's explicitly stated qualitative outcomes.

## 6. Radiation momentum and pressure — entrance extension

Electromagnetic radiation carries momentum. For energy $U$ incident normally on an ideal surface:

- complete absorption transfers momentum $p=U/c$;
- complete reflection transfers momentum change magnitude $2U/c$.

For a steady beam of intensity $I$ at normal incidence, the ideal radiation pressure is

$
\boxed{p_{\mathrm{rad}}=\frac Ic\quad\text{(absorbing surface)}}
$

$
\boxed{p_{\mathrm{rad}}=\frac{2I}{c}\quad\text{(perfectly reflecting surface)}}
$

These are ideal limits. Real surfaces may absorb, reflect and transmit different fractions of the incident radiation.

## 7. Worked checks

**Check A — field ratio.** A plane wave in vacuum has $E_0=90\,\mathrm{V\,m^{-1}}$.

$
\begin{aligned}
B_0&=\frac{E_0}{c} \\
&=\frac{90}{3.0\times10^8} \\
&=3.0\times10^{-7}\,\mathrm T
\end{aligned}
$

**Check B — displacement current.** The electric flux through a vacuum capacitor gap changes at $2.0\times10^8\,\mathrm{V\,m\,s^{-1}}$.

$
\begin{aligned}
I_d&=\varepsilon_0\frac{d\Phi_E}{dt} \\
&=(8.85\times10^{-12})(2.0\times10^8) \\
&=1.77\times10^{-3}\,\mathrm A
\end{aligned}
$

**Check C — wave speed in a non-magnetic dielectric.** If $\varepsilon_r=9$ and $\mu_r=1$,

$
v=\frac{c}{\sqrt9}=1.0\times10^8\,\mathrm{m\,s^{-1}}
$
