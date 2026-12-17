---
title: "Mathematics Formula Sheet"
description: "Compact Class XII Mathematics formula reference, combining every available chapter sheet."
sidebar:
  label: "Formula Sheet"
tags:
  - "Applications of derivatives"
  - "Differentiation"
  - "Integration"
  - "Definite integrals"
  - "Vector algebra"
  - "Dot product"
  - "Cross product"
  - "Probability"
  - "Conditional probability"
  - "Bayes theorem"
---

# Mathematics — Full Subject Formula Sheet

**CHSE Class XII core** from the existing chapter sheets. Conditions are shown where they affect use; detailed derivations, examples and entrance-only material remain in the linked full sheets.

## Applications of Derivatives

- **Related rates:** $oxed{\frac{dy}{dt}=\frac{dy}{dx}\frac{dx}{dt}}$; if $F(x,y)=0$, $oxed{F_x\dot x+F_y\dot y=0}$.
- **Circle / sphere:** $oxed{\frac{dA}{dt}=2\pi r\dot r}$; $oxed{\frac{dV}{dt}=4\pi r^2\dot r}$.
- **Monotonicity:** $oxed{f'(x)>0\Rightarrow\text{increasing}}$; $oxed{f'(x)<0\Rightarrow\text{decreasing}}$.
- **Extrema:** $f'$ changing $+\to-$ gives local maximum; $-\to+$ gives local minimum. At stationary $c$, $oxed{f''(c)<0\Rightarrow\max}$; $oxed{f''(c)>0\Rightarrow\min}$; $f''(c)=0$ is inconclusive.
- **Fixed sum $S$:** maximum product $oxed{P_{\max}=S^2/4}$, attained when both positive numbers are $S/2$.

[Full Applications of Derivatives formula sheet](/topics/maths/applications-of-derivatives/formula-sheet/)

## Integrals

- **Basic:** $oxed{\int x^n\,dx=\frac{x^{n+1}}{n+1}+C}$ ($oxed{n\ne-1}$); $oxed{\int\frac{dx}{x}=\ln|x|+C}$; $oxed{\int e^x\,dx=e^x+C}$; $oxed{\int a^x\,dx=\frac{a^x}{\ln a}+C}$ ($oxed{a>0,\ a\ne1}$).
- **Trigonometric:** $oxed{\int\sin x\,dx=-\cos x+C}$; $oxed{\int\cos x\,dx=\sin x+C}$; $oxed{\int\sec^2x\,dx=\tan x+C}$; $oxed{\int\csc^2x\,dx=-\cot x+C}$; $oxed{\int\sec x\tan x\,dx=\sec x+C}$; $oxed{\int\csc x\cot x\,dx=-\csc x+C}$.
- **Substitution / parts:** $oxed{\int f(g(x))g'(x)\,dx=\int f(t)\,dt}$, $t=g(x)$; $oxed{\int u\,dv=uv-\int v\,du}$.
- **Standard forms** ($a>0$): $oxed{\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa+C}$; $oxed{\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C}$; $oxed{\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa+C}$.
- **Definite integrals:** for $F'=f$, $oxed{\int_a^b f(x)\,dx=F(b)-F(a)}$; $oxed{\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx}$; for odd $f$, $oxed{\int_{-a}^{a}f(x)\,dx=0}$; for even $f$, $oxed{\int_{-a}^{a}f(x)\,dx=2\int_0^a f(x)\,dx}$.

[Full Integrals formula sheet](/topics/maths/integrals/formula-sheet/)

## Vector Algebra

- **Magnitude / direction:** $oxed{|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}}$; $oxed{\hat a=\frac{\vec a}{|\vec a|}}$ ($\vec a\ne\vec0$); $oxed{l^2+m^2+n^2=1}$.
- **Position / section:** $oxed{\overrightarrow{OP}=x\hat i+y\hat j+z\hat k}$; internal ratio $m:n$: $oxed{\vec p=\frac{n\vec a+m\vec b}{m+n}}$; external: $oxed{\vec p=\frac{m\vec b-n\vec a}{m-n}}$.
- **Dot product:** $oxed{\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2+a_3b_3}$; perpendicular iff $oxed{\vec a\cdot\vec b=0}$.
- **Projections:** scalar $oxed{\operatorname{comp}_{\vec b}\vec a=\frac{\vec a\cdot\vec b}{|\vec b|}}$; vector $oxed{\operatorname{proj}_{\vec b}\vec a=\frac{\vec a\cdot\vec b}{|\vec b|^2}\vec b}$.
- **Cross product / area:** $oxed{|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta}$; parallelogram area $oxed{|\vec a\times\vec b|}$; triangle area $oxed{\frac12|\vec a\times\vec b|}$; parallel iff $oxed{\vec a\times\vec b=\vec0}$.

[Full Vector Algebra formula sheet](/topics/maths/vector-algebra/formula-sheet/)

## Probability

- **Conditional / complement:** $oxed{P(A\mid B)=\frac{P(A\cap B)}{P(B)}}$; $oxed{P(A'\mid B)=1-P(A\mid B)}$ ($oxed{P(B)>0}$).
- **Multiplication / independence:** $oxed{P(A\cap B)=P(A)P(B\mid A)}$; for independent events $oxed{P(A\cap B)=P(A)P(B)}$.
- **Total probability:** for partition ${E_i}$, $oxed{P(A)=\sum_iP(E_i)P(A\mid E_i)}$.
- **Bayes:** $oxed{P(E_k\mid A)=\frac{P(E_k)P(A\mid E_k)}{\sum_iP(E_i)P(A\mid E_i)}}$.
- **Distribution / mean:** $oxed{p_i\ge0,\;\sum_i p_i=1}$; $oxed{E(X)=\mu=\sum_i x_ip_i}$.

[Full Probability formula sheet](/topics/maths/probability/formula-sheet/)

**Scope note:** Variance, binomial distribution, triple products and other topics explicitly labelled as entrance/Elements extensions remain in the relevant detailed chapter sheets; they are not promoted to CHSE core here.
