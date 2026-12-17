---
title: "Integrals — Boards Questions"
description: "Direct Elements of Mathematics Class XII exercise questions with worked answers, mapped to the CHSE Integrals syllabus."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Integrals — Boards Questions

## Quick navigation

- [Direct antiderivatives and elementary forms](#direct-antiderivatives-and-elementary-forms)
- [Substitution and standard forms](#substitution-and-standard-forms)
- [Quadratic denominators and radicals](#quadratic-denominators-and-radicals)
- [Integration by parts and partial fractions](#integration-by-parts-and-partial-fractions)
- [Definite integrals and properties](#definite-integrals-and-properties)

**Textbook source:** [Elements of Mathematics, Class XII, Chapter 9 — Integration (Part 2 scan supplied by the maintainer)](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-2_Sc2_Math2.pdf). Every question below retains its original exercise/question locator. Questions are selected from the CHSE M7 Integrals scope in SYLLABUS.md; each worked answer is written for revision. The 2-, 3- and 5-mark-style groupings are practice-depth guidance only, not official textbook or examination mark allocations.

## Direct antiderivatives and elementary forms

*Short-response practice — approximately 2-mark style.*

### Q01 — Elements, Exercise 9(a), Question 1(i)

Integrate $\int 2\,dx$.

**Answer**

$\boxed{2x+C}$.

### Q02 — Elements, Exercise 9(a), Question 1(ii)

Integrate $\int 3x^2\,dx$.

**Answer**

$\int 3x^2\,dx=3\cdot\frac{x^3}{3}+C=\boxed{x^3+C}$.

### Q03 — Elements, Exercise 9(a), Question 1(vi)

Integrate $\int\left(2\sqrt{x}+\frac{3}{\sqrt{x}}\right)\,dx$.

**Answer**

Write the integrand as $2x^{1/2}+3x^{-1/2}$ and apply the power rule:

$\int\left(2x^{1/2}+3x^{-1/2}\right)\,dx=\frac{4}{3}x^{3/2}+6x^{1/2}+C$.

$\boxed{\frac{4}{3}x\sqrt{x}+6\sqrt{x}+C}$.

### Q04 — Elements, Exercise 9(a), Question 1(ix)

Integrate $\int\frac{4}{x}\,dx$.

**Answer**

$\boxed{4\ln|x|+C}$.

### Q05 — Elements, Exercise 9(a), Question 1(xii)

Integrate $\int(x+3)(2-x)\,dx$.

**Answer**

Expand first: $(x+3)(2-x)=-x^2-x+6$.

$\int(x+3)(2-x)\,dx=-\frac{x^3}{3}-\frac{x^2}{2}+6x+C$.

$\boxed{-\frac{x^3}{3}-\frac{x^2}{2}+6x+C}$.

### Q06 — Elements, Exercise 9(a), Question 2(ii)

Integrate $\int\frac{dx}{\cos^2x}$.

**Answer**

$\int\sec^2x\,dx=\boxed{\tan x+C}$.

### Q07 — Elements, Exercise 9(a), Question 3(i)

Integrate $\int(e^x+2)\,dx$.

**Answer**

$\int(e^x+2)\,dx=e^x+2x+C$.

$\boxed{e^x+2x+C}$.

### Q08 — Elements, Exercise 9(a), Question 4(i)

Integrate $\int\left(\frac{5}{\sqrt{1-x^2}}+\frac{7}{1+x^2}\right)\,dx$.

**Answer**

Use $\int\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x+C$ and $\int\frac{dx}{1+x^2}=\tan^{-1}x+C$.

$\boxed{5\sin^{-1}x+7\tan^{-1}x+C}$.

## Substitution and standard forms

*Standard worked practice — approximately 3-mark style.*

### Q09 — Elements, Exercise 9(b), Question 1(i)

Integrate $\int\sin 3x\,dx$.

**Answer**

Put $u=3x$, so $du=3\,dx$.

$\int\sin 3x\,dx=\frac{1}{3}\int\sin u\,du=\boxed{-\frac{1}{3}\cos 3x+C}$.

### Q10 — Elements, Exercise 9(b), Question 1(ix)

Integrate $\int x^2\cos x^3\,dx$.

**Answer**

Put $u=x^3$, so $du=3x^2\,dx$.

$\int x^2\cos x^3\,dx=\frac{1}{3}\int\cos u\,du=\boxed{\frac{1}{3}\sin x^3+C}$.

### Q11 — Elements, Exercise 9(b), Question 2(i)

Integrate $\int\sin x\cos x\,dx$.

**Answer**

Put $u=\sin x$, so $du=\cos x\,dx$.

$\int\sin x\cos x\,dx=\int u\,du=\boxed{\frac{1}{2}\sin^2x+C}$.

### Q12 — Elements, Exercise 9(b), Question 2(iii)

Integrate $\int\frac{\cosec^2x}{1+\cot x}\,dx$.

**Answer**

Put $u=1+\cot x$, so $du=-\cosec^2x\,dx$.

$\int\frac{\cosec^2x}{1+\cot x}\,dx=-\int\frac{du}{u}=\boxed{-\ln|1+\cot x|+C}$.

## Quadratic denominators and radicals

### Q13 — Elements, Exercise 9(d), Question 1(i)

Integrate $\int\frac{dx}{\sqrt{11-4x^2}}$.

**Answer**

Put $u=\frac{2x}{\sqrt{11}}$. Then $dx=\frac{\sqrt{11}}{2}\,du$ and $\sqrt{11-4x^2}=\sqrt{11}\sqrt{1-u^2}$.

$\int\frac{dx}{\sqrt{11-4x^2}}=\frac{1}{2}\int\frac{du}{\sqrt{1-u^2}}=\boxed{\frac{1}{2}\sin^{-1}\left(\frac{2x}{\sqrt{11}}\right)+C}$.

### Q14 — Elements, Exercise 9(d), Question 1(vi)

Integrate $\int\frac{x+3}{\sqrt{9-x^2}}\,dx$.

**Answer**

Split the numerator:

$\int\frac{x+3}{\sqrt{9-x^2}}\,dx=\int\frac{x}{\sqrt{9-x^2}}\,dx+3\int\frac{dx}{\sqrt{9-x^2}}$.

The first integral is $-\sqrt{9-x^2}$ and the second is $3\sin^{-1}(x/3)$.

$\boxed{-\sqrt{9-x^2}+3\sin^{-1}\left(\frac{x}{3}\right)+C}$.

### Q15 — Elements, Exercise 9(d), Question 1(vii)

Integrate $\int\frac{dx}{\sqrt{5-x^2-4x}}$; use $x+2=z$.

**Answer**

Complete the square: $5-x^2-4x=9-(x+2)^2$.

$\int\frac{dx}{\sqrt{9-(x+2)^2}}=\boxed{\sin^{-1}\left(\frac{x+2}{3}\right)+C}$.

### Q16 — Elements, Exercise 9(d), Question 2(vii)

Integrate $\int\frac{dx}{x^2+6x+13}$; use $x+3=z$.

**Answer**

Complete the square: $x^2+6x+13=(x+3)^2+4$.

$\int\frac{dx}{(x+3)^2+4}=\boxed{\frac{1}{2}\tan^{-1}\left(\frac{x+3}{2}\right)+C}$.

### Q17 — Elements, Exercise 9(d), Question 2(viii)

Integrate $\int\frac{x+5}{x^2+6x+13}\,dx$.

**Answer**

Write $x+5=\frac{1}{2}(2x+6)+2$ and complete the square in the denominator.

$\int\frac{x+5}{x^2+6x+13}\,dx=\frac{1}{2}\ln(x^2+6x+13)+\tan^{-1}\left(\frac{x+3}{2}\right)+C$.

$\boxed{\frac{1}{2}\ln(x^2+6x+13)+\tan^{-1}\left(\frac{x+3}{2}\right)+C}$.

### Q18 — Elements, Exercise 9(d), Question 4(viii)

Integrate $\int\frac{2x+11}{\sqrt{x^2+10x+29}}\,dx$; use $x+5=z$.

**Answer**

Put $z=x+5$. Then $x^2+10x+29=z^2+4$ and $2x+11=2z+1$.

$\int\frac{2z+1}{\sqrt{z^2+4}}\,dz=2\sqrt{z^2+4}+\ln\left|z+\sqrt{z^2+4}\right|+C$.

$\boxed{2\sqrt{x^2+10x+29}+\ln\left|x+5+\sqrt{x^2+10x+29}\right|+C}$.

## Integration by parts and partial fractions

*Extended worked practice — approximately 5-mark style.*

### Q19 — Elements, Exercise 9(e), Question 1(i)

Integrate $\int(1+x)e^x\,dx$.

**Answer**

Take $u=1+x$ and $dv=e^x\,dx$. Then $du=dx$ and $v=e^x$.

$\int(1+x)e^x\,dx=(1+x)e^x-\int e^x\,dx=xe^x+C$.

$\boxed{xe^x+C}$.

### Q20 — Elements, Exercise 9(e), Question 2(i)

Integrate $\int x\sin x\,dx$.

**Answer**

Take $u=x$ and $dv=\sin x\,dx$. Then $du=dx$ and $v=-\cos x$.

$\int x\sin x\,dx=-x\cos x+\int\cos x\,dx$.

$\boxed{-x\cos x+\sin x+C}$.

### Q21 — Elements, Exercise 9(e), Question 2(ii)

Integrate $\int x^2\cos x\,dx$.

**Answer**

Apply integration by parts twice:

$\int x^2\cos x\,dx=x^2\sin x-2\int x\sin x\,dx$.

Using Q20's integration-by-parts result (or repeating the same steps),

$\boxed{x^2\sin x+2x\cos x-2\sin x+C}$.

### Q22 — Elements, Exercise 9(f), Question 1(i)

Integrate $\int\frac{4x-9}{x^2-5x+6}\,dx$.

**Answer**

Factor the denominator: $x^2-5x+6=(x-2)(x-3)$.

$\frac{4x-9}{(x-2)(x-3)}=\frac{1}{x-2}+\frac{3}{x-3}$.

$\boxed{\ln|x-2|+3\ln|x-3|+C}$.

### Q23 — Elements, Exercise 9(f), Question 1(ii)

Integrate $\int\frac{3x}{(x-4)(x+2)}\,dx$.

**Answer**

Decompose:

$\frac{3x}{(x-4)(x+2)}=\frac{2}{x-4}+\frac{1}{x+2}$.

$\boxed{2\ln|x-4|+\ln|x+2|+C}$.

### Q24 — Elements, Exercise 9(f), Question 4(i)

Integrate $\int\frac{dx}{x^2-5}$.

**Answer**

Use the standard form $\int\frac{dx}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C$ with $a=\sqrt{5}$.

$\boxed{\frac{1}{2\sqrt{5}}\ln\left|\frac{x-\sqrt{5}}{x+\sqrt{5}}\right|+C}$.

### Q25 — Elements, Exercise 9(f), Question 4(ii)

Integrate $\int\frac{dx}{2x^2+8x+7}$.

**Answer**

Complete the square:

$2x^2+8x+7=2\left((x+2)^2-\frac{1}{2}\right)$.

Use $\int\frac{du}{u^2-a^2}=\frac{1}{2a}\ln\left|\frac{u-a}{u+a}\right|+C$, with $u=x+2$ and $a=1/\sqrt{2}$.

$\boxed{\frac{\sqrt{2}}{4}\ln\left|\frac{x+2-\frac{1}{\sqrt{2}}}{x+2+\frac{1}{\sqrt{2}}}\right|+C}$.

### Q26 — Elements, Exercise 9(f), Question 5(i)

Integrate $\int\frac{dx}{3-x^2}$.

**Answer**

Use $\int\frac{dx}{a^2-x^2}=\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right|+C$ with $a=\sqrt{3}$.

$\boxed{\frac{1}{2\sqrt{3}}\ln\left|\frac{\sqrt{3}+x}{\sqrt{3}-x}\right|+C}$.

## Definite integrals and properties

*Standard worked practice — approximately 2- to 3-mark style.*

### Q27 — Elements, Exercise 9(j), Question 1(i)

Evaluate $\int_{-2}^{3}x^4\,dx$.

**Answer**

$\int_{-2}^{3}x^4\,dx=\left[\frac{x^5}{5}\right]_{-2}^{3}=\frac{3^5-(-2)^5}{5}=\boxed{55}$.

### Q28 — Elements, Exercise 9(k), Question 2(ii)

Evaluate $\int_{-a}^{a}(x^5+2x^2+x)\,dx$.

**Answer**

The terms $x^5$ and $x$ are odd, so their symmetric-interval integrals are zero. The term $2x^2$ is even:

$\int_{-a}^{a}(x^5+2x^2+x)\,dx=2\int_0^a2x^2\,dx=\boxed{\frac{4a^3}{3}}$.

### Q29 — Elements, Exercise 9(j), Question 2(ii)

Evaluate $\int_0^{\pi/2}\cos 2x\,dx$.

**Answer**

$\int_0^{\pi/2}\cos 2x\,dx=\left[\frac{\sin 2x}{2}\right]_0^{\pi/2}=\boxed{0}$.

### Q30 — Elements, Exercise 9(j), Question 5(i)

Evaluate $\int_0^1\frac{dx}{3x+2}$.

**Answer**

$\int_0^1\frac{dx}{3x+2}=\left[\frac{1}{3}\ln|3x+2|\right]_0^1=\boxed{\frac{1}{3}\ln\left(\frac{5}{2}\right)}$.
