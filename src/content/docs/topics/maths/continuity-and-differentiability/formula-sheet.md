---
title: "Continuity and Differentiability — Formula Sheet"
description: "Compact Class XII results for continuity, derivatives and derivative methods."
sidebar:
  label: "Formula Sheet"
  order: 2
tags:
  - "Continuity condition"
  - "One-sided limits"
  - "Derivative definition"
  - "Chain rule"
  - "Exponential derivative"
  - "Logarithmic derivative"
  - "Inverse sine derivative"
  - "Inverse cosine derivative"
  - "Inverse tangent derivative"
  - "Implicit differentiation"
  - "Logarithmic differentiation"
  - "Parametric derivative"
  - "Second derivative"
---

# Continuity and Differentiability — Formula Sheet

Conditions are shown before each result. Do not use inverse-trigonometric identities outside their real domains.

## Continuity

**At an interior point $a$.**

<!-- formula-result -->
$
\boxed{\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)}
$

**Differentiability at $a$.**

<!-- formula-result -->
$
\boxed{f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h}
$

## Chain rule and elementary derivatives

**Power rule for differentiable $u(x)$.**

<!-- formula-result -->
$
\boxed{\frac{d}{dx}u^n=nu^{n-1}u'}
$

**Exponential.**

<!-- formula-result -->
$
\boxed{\frac{d}{dx}e^u=e^u u'}
$

**General base $a>0$, $a\ne1$.**

<!-- formula-result -->
$
\boxed{\frac{d}{dx}a^u=a^u\ln(a)u'}
$

**Natural logarithm, $u>0$.**

<!-- formula-result -->
$
\boxed{\frac{d}{dx}\ln u=\frac{u'}u}
$

## Inverse trigonometric functions

**For $|u|<1$.**

<!-- formula-result -->
$
\boxed{\frac{d}{dx}\sin^{-1}u=\frac{u'}{\sqrt{1-u^2}}}
$

<!-- formula-result -->
$
\boxed{\frac{d}{dx}\cos^{-1}u=-\frac{u'}{\sqrt{1-u^2}}}
$

**For real $u$.**

<!-- formula-result -->
$
\boxed{\frac{d}{dx}\tan^{-1}u=\frac{u'}{1+u^2}}
$

## Implicit and logarithmic differentiation

**For $F(x,y)=0$, where $F_y\ne0$.**

<!-- formula-result -->
$
\boxed{\frac{dy}{dx}=-\frac{F_x}{F_y}}
$

**For $y=u(x)^{v(x)}$, with $u>0$.**

<!-- formula-result -->
$
\boxed{\frac{y'}y=v'\ln u+v\frac{u'}u}
$

## Parametric and second derivatives

**For $x=x(t)$, $y=y(t)$ and $dx/dt\ne0$.**

<!-- formula-result -->
$
\boxed{\frac{dy}{dx}=\frac{dy/dt}{dx/dt}}
$

**Second derivative in parametric form.**

<!-- formula-result -->
$
\boxed{\frac{d^2y}{dx^2}=\frac1{dx/dt}\frac{d}{dt}\left(\frac{dy/dt}{dx/dt}\right)}
$

**Useful inverse-tangent second derivative.**

<!-- formula-result -->
$
\boxed{y=\tan^{-1}x\Rightarrow y''=-\frac{2x}{(1+x^2)^2}}
$

[Detailed chapter notes](/topics/maths/continuity-and-differentiability/)
