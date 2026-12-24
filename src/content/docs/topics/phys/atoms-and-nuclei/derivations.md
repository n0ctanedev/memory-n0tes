---
title: "Atoms and Nuclei — Derivations"
description: "Reproducible derivations for Rutherford closest approach, Bohr orbit results, nuclear density, mass defect and reaction energy."
sidebar:
  label: "Derivations"
  order: 4
topic: phys
---

# Atoms and Nuclei — Derivations

## 1. Rutherford distance of closest approach

Consider an alpha particle of charge $+2e$ and initial kinetic energy $K$ approaching a stationary nucleus of charge $+Ze$ in a head-on collision. At the closest point the alpha particle momentarily comes to rest, so its initial kinetic energy has been converted into electrostatic potential energy.

Taking zero electrostatic potential energy at infinite separation:

$
K=\frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r_{\min}}
$

Rearranging:

$
\boxed{r_{\min}=\frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K}}
$

Thus the closest-approach distance is directly proportional to the target proton number $Z$ and inversely proportional to the incident kinetic energy $K$. This result assumes a head-on trajectory and neglects nuclear forces until the particle reaches nuclear distances.

## 2. Bohr orbit radius, speed and energy

For a hydrogen atom, an electron of mass $m$ and charge magnitude $e$ moves in a circular orbit around a proton.

### Step 1 — Coulomb force supplies centripetal force

$
\frac{1}{4\pi\varepsilon_0}\frac{e^2}{r^2}=\frac{mv^2}{r}
$

Therefore,

$
v^2=\frac{e^2}{4\pi\varepsilon_0mr}
$

### Step 2 — Apply angular-momentum quantisation

$
mvr=\frac{nh}{2\pi}
$

Squaring and substituting the force relation:

$
m^2v^2r^2=\frac{n^2h^2}{4\pi^2}
$

$
\frac{me^2r}{4\pi\varepsilon_0}=\frac{n^2h^2}{4\pi^2}
$

Hence,

$
\boxed{r_n=\frac{\varepsilon_0h^2}{\pi me^2}n^2=a_0n^2}
$

where $a_0$ is the Bohr radius.

### Step 3 — Obtain electron speed

Using $m v_n r_n=nh/(2\pi)$ with $r_n=a_0n^2$:

$
\boxed{\begin{aligned}
v_n&=\frac{e^2}{2\varepsilon_0h}\frac1n\\
&\approx\frac{2.19\times10^6}{n}\ \mathrm{m\,s^{-1}}
\end{aligned}}
$

### Step 4 — Obtain total energy

The kinetic energy is

$
\begin{aligned}
K_n&=\frac12mv_n^2\\
&=\frac{e^2}{8\pi\varepsilon_0r_n}
\end{aligned}
$

The electrostatic potential energy is

$
\begin{aligned}
U_n&=-\frac{e^2}{4\pi\varepsilon_0r_n}\\
&=-2K_n
\end{aligned}
$

Therefore the total energy is

$
E_n=K_n+U_n=-K_n
$

Substituting $r_n=a_0n^2$ gives

$
\boxed{\begin{aligned}
E_n&=-\frac{me^4}{8\varepsilon_0^2h^2}\frac1{n^2}\\
&=-\frac{13.6}{n^2}\ \mathrm{eV}
\end{aligned}}
$

**Scope note:** CHSE asks for the hydrogen-atom radius, velocity and energy expressions. The hydrogen line spectrum remains qualitative. The derivation above is included as a reproducible reference; it should not be read as a separate CHSE derivation requirement.

## 3. Nuclear density is approximately independent of mass number

The nuclear radius is

$
R=R_0A^{1/3}
$

Assume the nuclear mass is approximately $A m_N$, where $m_N$ is the average nucleon mass. The nuclear density is then

$
\begin{aligned}
\rho&=\frac{\text{nuclear mass}}{\text{nuclear volume}}\\
&=\frac{Am_N}{\frac43\pi R^3}\\
&=\frac{Am_N}{\frac43\pi(R_0A^{1/3})^3}\\
&=\frac{Am_N}{\frac43\pi R_0^3A}
\end{aligned}
$

The mass number cancels:

$
\boxed{\rho=\frac{3m_N}{4\pi R_0^3}\approx\text{constant}}
$

Thus nuclear density is nearly the same for light and heavy nuclei.

## 4. Mass defect from atomic masses

For a neutral atom with proton number $Z$ and mass number $A$, the measured atomic mass includes $Z$ electrons. A neutral hydrogen atom contains one proton and one electron. Therefore using neutral hydrogen-atom masses automatically balances the electron masses on both sides.

The separated constituent reference mass is

$
Zm_{\mathrm H}+(A-Z)m_n
$

Subtract the measured neutral atomic mass:

$
\boxed{\Delta m=Zm_{\mathrm H}+(A-Z)m_n-M_{\mathrm{atom}}}
$

The binding energy is the equivalent energy of this mass difference:

$
\boxed{B=\Delta mc^2}
$

If masses are entered in unified atomic mass units:

$
\boxed{B(\mathrm{MeV})=\Delta m(\mathrm u)\times931.5}
$

Use the proton mass formula only when $M$ is the mass of the bare nucleus, not a neutral atom.

## 5. Reaction energy and binding-energy change

For a nuclear reaction, let the total initial rest mass be $m_i$ and the total final rest mass be $m_f$. Conservation of total mass–energy gives the energy available to reaction products:

$
Q=(m_i-m_f)c^2
$

A nucleus's binding energy is the energy needed to separate its nucleons. Therefore the reaction's change in total binding energy is

$
\Delta B=B_f-B_i
$

The two expressions are equal:

$
\boxed{Q=(m_i-m_f)c^2=B_f-B_i}
$

If $Q>0$, the products are more tightly bound in total and energy is released. If $Q<0$, the reaction requires energy input. For fission and fusion, use the binding-energy-per-nucleon curve to identify why the products can be more tightly bound.
