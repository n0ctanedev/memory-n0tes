---
title: "Continuity and Differentiability — Boards Questions"
description: "30 direct Elements of Mathematics Class XII exercise questions with worked solutions."
sidebar:
  label: "Boards Questions"
  order: 5
---

# Continuity and Differentiability — Boards Questions

## Sections

- [Q01–Q05: Continuity and intermediate-value checks](#continuity-and-intermediate-value-checks)
- [Q06–Q13: Chain rule and elementary differentiation](#chain-rule-and-elementary-differentiation)
- [Q14–Q16: Inverse-trigonometric derivatives](#inverse-trigonometric-derivatives)
- [Q17–Q19: Logarithmic differentiation](#logarithmic-differentiation)
- [Q20–Q25: Implicit differentiation](#implicit-differentiation)
- [Q26–Q30: Parametric and second-order derivatives](#parametric-and-second-order-derivatives)

All questions below are direct, unmodified question prompts from the accepted **Elements of Mathematics, Class XII (2017), Chapter 7** exercises. The source exercise number is retained beside each item. Multi-part questions stay grouped; each numbered heading represents one parent exercise question.

## Continuity and intermediate-value checks

### Q01 — Continuity — parameter

**Elements · Exercise 7(a) · Q3**

Choose $a$ so that $f(x)=\frac{\sin ax}{\sin x}$ for $x\ne0$ and $f(0)=1/a$ is continuous at $0$.

**Solution**

The limit is $\lim_{x\to0}\sin(ax)/\sin x=a$. Continuity requires $a=1/a$, so $a^2=1$ and $a=\pm1$. Both values are non-zero and satisfy the condition.

### Q02 — Continuity — piecewise constants

**Elements · Exercise 7(a) · Q4**

If $f(x)=ax^2+b$ for $x<1$, $f(1)=1$, and $f(x)=2ax-b$ for $x>1$, find $a,b$ so that $f$ is continuous at $1$.

**Solution**

Left limit $a+b$ and right limit $2a-b$ must both equal 1. Thus $a+b=1$, $2a-b=1$. Adding gives $3a=2$, hence $a=2/3$ and $b=1/3$.

### Q03 — Continuity of sine

**Elements · Exercise 7(a) · Q5**

Show that $\sin x$ is continuous for every real $x$.

**Solution**

Using $\sin(a+h)-\sin a=2\sin(h/2)\cos(a+h/2)$, we have $|\sin(a+h)-\sin a|\le2|\sin(h/2)|\le|h|$. This tends to 0 as $h\to0$, so $\lim_{x\to a}\sin x=\sin a$.

### Q04 — Intermediate value theorem — exponential

**Elements · Exercise 7(a) · Q10**

Show that $e^x-2=0$ has a root between $0$ and $1$.

**Solution**

Let $f(x)=e^x-2$, continuous on $[0,1]$. Then $f(0)=-1<0$ and $f(1)=e-2>0$. The intermediate value theorem guarantees at least one root in $(0,1)$.

### Q05 — Intermediate value theorem — polynomial

**Elements · Exercise 7(a) · Q11**

Show that $x^5+x+1=0$ has a root between $-1$ and $0$.

**Solution**

Let $f(x)=x^5+x+1$. It is continuous on $[-1,0]$. $f(-1)=-1$ and $f(0)=1$. Since the signs differ, the intermediate value theorem guarantees a zero in $(-1,0)$.

## Chain rule and elementary differentiation

### Q06 — Chain rule — power of a quadratic

**Elements · Exercise 7(c) · Q1**

Differentiate $(x^2+5)^8$.

**Solution**

By the chain rule, $y'=8(x^2+5)^7(2x)=16x(x^2+5)^7$.

### Q07 — Chain rule — reciprocal composite

**Elements · Exercise 7(c) · Q2**

Differentiate $\frac{1}{(x^3+\sin x)^2}$.

**Solution**

Write $y=(x^3+\sin x)^{-2}$. Then $y'=-2(x^3+\sin x)^{-3}(3x^2+\cos x)$.

### Q08 — Chain rule — logarithm

**Elements · Exercise 7(c) · Q3**

Differentiate $\ln(\sqrt{x}+1)$.

**Solution**

Let $u=\sqrt{x}+1$. Then $u'=1/(2\sqrt{x})$, so $y'=u'/u=1/[2\sqrt{x}(\sqrt{x}+1)]$.

### Q09 — Chain rule — trigonometric sum

**Elements · Exercise 7(c) · Q4**

Differentiate $\sin 5x+\cos 7x$.

**Solution**

Differentiate each composite term: $y'=5\cos5x-7\sin7x$.

### Q10 — Chain rule — exponential composite

**Elements · Exercise 7(c) · Q5**

Differentiate $e^{\sin t}$ with respect to $t$.

**Solution**

The derivative of the exponent is $\cos t$, hence $dy/dt=e^{\sin t}\cos t$.

### Q11 — Chain rule — square root of quadratic

**Elements · Exercise 7(c) · Q6**

Differentiate $\sqrt{ax^2+bx+c}$ with respect to $x$.

**Solution**

Set $u=ax^2+bx+c$. Then $y'=u'/(2\sqrt u)=(2ax+b)/(2\sqrt{ax^2+bx+c})$.

### Q12 — Chain rule — tangent power

**Elements · Exercise 7(c) · Q11**

Differentiate $\tan^3x$.

**Solution**

By the chain rule, $y'=3\tan^2x\sec^2x$.

### Q13 — Chain rule — product of sines and cosines

**Elements · Exercise 7(c) · Q14**

Differentiate $\sin5x\cos7x$.

**Solution**

Product rule gives $y'=5\cos5x\cos7x-7\sin5x\sin7x$.

## Inverse-trigonometric derivatives

### Q14 — Inverse sine

**Elements · Exercise 7(d) · Q2**

Differentiate $\sin^{-1}(2x)$.

**Solution**

Using $d(\sin^{-1}u)/dx=u'/\sqrt{1-u^2}$, $y'=2/\sqrt{1-4x^2}$.

### Q15 — Inverse tangent composite

**Elements · Exercise 7(d) · Q7**

Differentiate $\tan^{-1}(\cos\sqrt{x})$.

**Solution**

Let $u=\cos\sqrt{x}$. Then $u'=-\sin\sqrt{x}/(2\sqrt{x})$. Thus $y'=-\sin\sqrt{x}/[2\sqrt{x}(1+\cos^2\sqrt{x})]$.

### Q16 — Inverse sine with product power

**Elements · Exercise 7(d) · Q10**

Differentiate $(x\sin^{-1}x)^{15}$.

**Solution**

By chain and product rules, $y'=15(x\sin^{-1}x)^{14}\left(\sin^{-1}x+\frac{x}{\sqrt{1-x^2}}\right)$.

## Logarithmic differentiation

### Q17 — Logarithmic differentiation — x power x

**Elements · Exercise 7(f) · Q1**

Differentiate $y=x^x$ for $x>0$.

**Solution**

Take logarithms: $\ln y=x\ln x$. Then $y'/y=\ln x+1$, so $y'=x^x(1+\ln x)$.

### Q18 — Logarithmic differentiation — variable exponent

**Elements · Exercise 7(f) · Q3**

Differentiate $y=x^{\sin x}$ for $x>0$.

**Solution**

Take logs: $\ln y=\sin x\ln x$. Differentiate: $y'/y=\cos x\ln x+\sin x/x$. Therefore $y'=x^{\sin x}(\cos x\ln x+\sin x/x)$.

### Q19 — Logarithmic differentiation — nested exponent

**Elements · Exercise 7(f) · Q5**

Differentiate $y=2^{2^x}$.

**Solution**

Using $d(a^u)/dx=a^u\ln(a)u'$, $y'=2^{2^x}\ln2\cdot2^x\ln2=(\ln2)^2 2^{x+2^x}$.

## Implicit differentiation

### Q20 — Implicit differentiation — polynomial relation

**Elements · Exercise 7(g) · Q1**

If $xy^2+x^2y+1=0$, find $dy/dx$.

**Solution**

Differentiate: $y^2+2xyy'+2xy+x^2y'=0$. Collect $y'$: $(2xy+x^2)y'=-(y^2+2xy)$. Thus $y'=-(y^2+2xy)/(2xy+x^2)$.

### Q21 — Implicit differentiation — ellipse

**Elements · Exercise 7(g) · Q3**

If $x^2+3y^2=5$, find $dy/dx$.

**Solution**

Differentiate: $2x+6yy'=0$, hence $y'=-x/(3y)$.

### Q22 — Implicit differentiation — tangent relation

**Elements · Exercise 7(g) · Q5**

If $y=\tan(xy)$, find $dy/dx$.

**Solution**

Differentiate: $y'=\sec^2(xy)(y+xy')$. Rearrange: $y'(1-x\sec^2(xy))=y\sec^2(xy)$, so $y'=\frac{y\sec^2(xy)}{1-x\sec^2(xy)}$.

### Q23 — Implicit differentiation — logarithmic relation

**Elements · Exercise 7(g) · Q6**

If $x=y\ln(xy)$, find $dy/dx$.

**Solution**

Differentiate the right side: $1=y'\ln(xy)+y(1/x+y'/y)$. Thus $1-y/x=y'(1+\ln(xy))$, so $y'=\frac{1-y/x}{1+\ln(xy)}$.

### Q24 — Implicit differentiation — exponential relation

**Elements · Exercise 7(g) · Q7**

If $e^{xy}+y\sin x=1$, find $dy/dx$.

**Solution**

Differentiate: $e^{xy}(y+xy')+y'\sin x+y\cos x=0$. Therefore $y'(xe^{xy}+\sin x)=-(ye^{xy}+y\cos x)$.

### Q25 — Implicit differentiation — trigonometric relation

**Elements · Exercise 7(g) · Q10**

If $\sin(x+y)=y\cos(x+y)$, prove that $\frac{dy}{dx}=-\frac{1+y^2}{y^2}$.

**Solution**

Differentiate implicitly:
$
\cos(x+y)(1+y')=y'\cos(x+y)-y\sin(x+y)(1+y').
$
Cancel the $y'\cos(x+y)$ terms:
$
\cos(x+y)=-y\sin(x+y)(1+y').
$
From the given relation, $\cot(x+y)=1/y$. Divide by $\sin(x+y)$ and rearrange:
$
\begin{aligned}
\frac1y&=-y(1+y')\\
\Rightarrow\quad y'&=-\frac{1+y^2}{y^2}.
\end{aligned}
$
## Parametric and second-order derivatives

### Q26 — Parametric differentiation — circle

**Elements · Exercise 7(h) · Q1**

If $x=a\cos\theta$ and $y=a\sin\theta$, find $dy/dx$.

**Solution**

$dx/d\theta=-a\sin\theta$ and $dy/d\theta=a\cos\theta$. Thus $dy/dx=-\cot\theta$.

### Q27 — Parametric differentiation — polynomial parameter

**Elements · Exercise 7(h) · Q2**

If $x=at^2$ and $y=2at$, find $dy/dx$ at $t=1/2$.

**Solution**

$dx/dt=2at$ and $dy/dt=2a$. Hence $dy/dx=1/t$, so at $t=1/2$ the value is 2.

### Q28 — Parametric differentiation — astroid

**Elements · Exercise 7(h) · Q3**

If $x=a\cos^3t$ and $y=a\sin^3t$, find $dy/dx$ at $t=\pi/4$.

**Solution**

$dx/dt=-3a\cos^2t\sin t$ and $dy/dt=3a\sin^2t\cos t$. Thus $dy/dx=-\tan t$, so at $\pi/4$ the slope is $-1$.

### Q29 — Second derivative — inverse tangent

**Elements · Exercise 7(l) · Q1**

If $y=\tan^{-1}x$, prove that $(1+x^2)y_2+2xy_1=0$.

**Solution**

$y_1=1/(1+x^2)$. Differentiating $(1+x^2)y_1=1$ gives $2xy_1+(1+x^2)y_2=0$, as required.


### Q30 — Parametric differentiation with inverse-trig relations

**Elements · Exercise 7(h) · Q4**

If $\sin x=\frac{2t}{1+t^2}$ and $\tan y=\frac{2t}{1-t^2}$, find $\frac{dy}{dx}$.

**Solution**

For the standard real branch $|t|<1$, differentiate the first relation:

$\cos x\,\frac{dx}{dt}=\frac{2(1-t^2)}{(1+t^2)^2}$.

Since $\cos x=\frac{1-t^2}{1+t^2}$, this gives $dx/dt=2/(1+t^2)$. From the second relation,

$\sec^2y\,\frac{dy}{dt}=\frac{2(1+t^2)}{(1-t^2)^2}$,

and $\sec^2y=(1+t^2)^2/(1-t^2)^2$, so $dy/dt=2/(1+t^2)$. Therefore $dy/dx=(dy/dt)/(dx/dt)=1$.
