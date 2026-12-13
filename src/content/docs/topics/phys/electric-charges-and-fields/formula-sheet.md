---
title: "Electric Charges and Fields — Formula Sheet"
description: "CHSE Board electric-charge and point-charge field formulas, followed by clearly separated entrance extensions."
sidebar:
  label: "Formula Sheet"
  order: 3
tags:
  - "Quantisation of charge"
  - "Coulomb's law"
  - "Electric field"
  - "Point charge"
  - "Electric force"
  - "Electric dipole"
  - "Electric flux"
  - "Gauss's law"
---

# Electric Charges and Fields — Formula Sheet

Use SI units unless stated otherwise. The CHSE core below follows the rationalised Class XII scope: electric charge and conservation, Coulomb's law, electric field due to a point charge, and field lines. Formulae for superposition, continuous charge distributions, dipoles, flux and Gauss-law applications are separated as JEE Main 2027 / NEET UG 2026 extensions. The Coulomb-in-a-medium relation is separately marked as additional textbook context.

## CHSE Board core

### Charge

For integral charge transfer, where $n$ is an integer:

<!-- formula-result -->
$
\boxed{q=ne}
$

The elementary charge magnitude is $e=1.602\,176\,634\times10^{-19}\ \mathrm C$.

### Coulomb's law

For two stationary point charges in vacuum separated by $r$:

<!-- formula-result -->
$
\boxed{F=k\frac{|q_1q_2|}{r^2}}
$

Here $k=1/(4\pi\varepsilon_0)$. The force acts along the line joining the charges; like charges repel and unlike charges attract.

### Electric field

Definition for a sufficiently small positive test charge:

<!-- formula-result -->
$
\boxed{\vec E=\lim_{q_0\to0}\frac{\vec F}{q_0}}
$

Field due to a point charge:

<!-- formula-result -->
$
\boxed{\vec E=k\frac{q}{r^2}\hat r}
$

Force on a charge $q$ in an external field:

<!-- formula-result -->
$
\boxed{\vec F=q\vec E}
$

---

## Entrance-syllabus extensions

<Aside type="caution">
  **Outside CHSE Odisha Board syllabus:** The following sections contain JEE Main 2027 / NEET UG 2026 topics and separately labelled textbook context; they are not prescribed in the CHSE rationalised Class XII chapter scope.
</Aside>


### Superposition and continuous charge distribution

For several source charges:

<!-- formula-result -->
$
\boxed{\vec E_{\mathrm{net}}=\sum_i\vec E_i}
$

Charge densities:

<!-- formula-result -->
$
\boxed{\lambda=\frac{dq}{dl},\qquad \sigma=\frac{dq}{dA},\qquad \rho=\frac{dq}{dV}}
$

### Electric dipole

For charges $+q$ and $-q$ separated by $2a$:

<!-- formula-result -->
$
\boxed{p=2aq}
$

Exact axial field at an external point $r>a$:

<!-- formula-result -->
$
\boxed{E_{\mathrm{axial}}=k\frac{2pr}{(r^2-a^2)^2}}
$

Short-dipole axial approximation, valid for $r\gg a$:

<!-- formula-result -->
$
\boxed{E_{\mathrm{axial}}\approx\frac{2kp}{r^3}}
$

Exact equatorial field:

<!-- formula-result -->
$
\boxed{E_{\mathrm{equatorial}}=k\frac{p}{(r^2+a^2)^{3/2}}}
$

Short-dipole equatorial approximation, valid for $r\gg a$:

<!-- formula-result -->
$
\boxed{E_{\mathrm{equatorial}}\approx\frac{kp}{r^3}}
$

Torque in a uniform field:

<!-- formula-result -->
$
\boxed{\vec\tau=\vec p\times\vec E,\qquad \tau=pE\sin\theta}
$

Potential energy in a uniform field:

<!-- formula-result -->
$
\boxed{U=-pE\cos\theta}
$

### Electric flux and Gauss's law

For a plane surface in a uniform field, with $\theta$ measured from the area vector:

<!-- formula-result -->
$
\boxed{\Phi_E=EA\cos\theta}
$

For any closed surface:

<!-- formula-result -->
$
\boxed{\oint_S\vec E\cdot d\vec A=\frac{q_{\mathrm{enclosed}}}{\varepsilon_0}}
$

### Standard Gauss-law results

These results require the ideal symmetry stated beside each expression.

Uniform infinite line charge:

<!-- formula-result -->
$
\boxed{E=\frac{|\lambda|}{2\pi\varepsilon_0r}}
$

Uniform infinite non-conducting plane sheet:

<!-- formula-result -->
$
\boxed{E=\frac{|\sigma|}{2\varepsilon_0}}
$

Thin uniformly charged spherical shell:

<!-- formula-result -->
$
\boxed{
E=
\begin{cases}
0,&r<R\\
k|Q|/r^2,&r>R
\end{cases}
}
$

Conducting surface in vacuum, immediately outside:

<!-- formula-result -->
$
\boxed{E=\frac{|\sigma|}{\varepsilon_0}}
$

### Additional textbook context — Coulomb force in a medium

### Coulomb force in a medium

For a homogeneous medium with relative permittivity $K$:

<!-- formula-result -->
$
\boxed{F_{\mathrm{medium}}=\frac{F_{\mathrm{vacuum}}}{K}}
$
