---
title: "Differential Equations — Derivations"
description: "Reproducible derivations of the integrating-factor method and the homogeneous substitution used in Class XII."
sidebar:
  label: "Derivations"
  order: 3
---

# Differential Equations — Derivations

## 1. Derivation of the first-order linear solution

Start with the normalized equation

$
\frac{dy}{dx}+P(x)y=Q(x).
$

Let $I(x)$ be a non-zero differentiable multiplier. Multiplying gives

$
I\frac{dy}{dx}+IPy=IQ.
$

The product rule gives

$
\frac{d}{dx}(Iy)=I\frac{dy}{dx}+I'y.
$

The left-hand side of the multiplied equation equals this total derivative if

$
I'=PI.
$

Separate and integrate:

$
\begin{aligned}
\frac{dI}{I}&=P(x)\,dx,\\
\ln|I|&=\int P(x)\,dx,\\
I&=e^{\int P(x)\,dx}.
\end{aligned}
$

A non-zero constant multiplier is absorbed into the final arbitrary constant, so this choice is sufficient. The equation is now

$
\frac{d}{dx}(Iy)=IQ.
$

Integrating produces

$
Iy=\int IQ\,dx+C.
$

Thus

$
\boxed{y=e^{-\int Pdx}\left(\int Qe^{\int Pdx}\,dx+C\right)}.
$

The same derivation works for $dx/dy+P_1(y)x=Q_1(y)$ by interchanging the dependent variable $y$ with $x$ and differentiating with respect to $y$.

## 2. Why the homogeneous substitution works

Suppose the first-order equation has the form

$
\frac{dy}{dx}=F\left(\frac yx\right).
$

Its right-hand side depends on the ratio $y/x$. Put

$
y=vx,
$

where $v$ is a function of $x$. Differentiating the product (not treating $v$ as a constant) gives

$
\frac{dy}{dx}=v+x\frac{dv}{dx}.
$

Substitution yields

$
v+x\frac{dv}{dx}=F(v).
$

Rearrange:

$
x\frac{dv}{dx}=F(v)-v.
$

Where the denominator is non-zero, separate:

$
\frac{dv}{F(v)-v}=\frac{dx}{x}.
$

Both sides can now be integrated. After solving for the relation between $v$ and $x$, replace $v$ by $y/x$. Any values excluded while dividing by $F(v)-v$ must be tested separately in the transformed equation; they may give straight-line solutions $y=v_0x$.

## 3. Order and degree — transformation example

Consider

$
a y''=\left(1+(y')^2\right)^{3/2},\qquad a\ne0.
$

The highest derivative is $y''$, so the order is 2. The equation contains a fractional power, so it is not yet polynomial in derivatives. Square both sides:

$
a^2(y'')^2=\left(1+(y')^2\right)^3.
$

Now it is polynomial in derivatives and the highest-order derivative has power 2. The degree is 2.

By contrast, in $e^{y'}=x$ the derivative remains inside an exponential. It cannot be made a polynomial in derivatives, so the degree is not defined.
