---
title: "Differential Equations — Boards Questions"
description: "30 fully worked Elements of Mathematics Class XII exercise questions, grouped by suggested answer depth."
sidebar:
  label: "Boards Questions"
  order: 5
---

# Differential Equations — Boards Questions

**Textbook source:** [Elements of Mathematics, Class XII, 2017 edition, Chapter 11 — Differential Equations](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-2_Sc2_Math2.pdf). Each item retains its exercise locator. All 30 are direct textbook exercises mapped to the CHSE M9 syllabus. No question below is represented as an annual CHSE Board PYQ.

## Quick navigation

[2 Marks](#2-marks) · [3 Marks](#3-marks) · [5 Marks](#5-marks)

**The 2-, 3- and 5-mark groups indicate suggested answer depth, not official CHSE mark allocations.** Each question is a written-response problem with a worked solution.

## 2 Marks

### 1 - Determine the order and degree of $\displaystyle y\sec^2x\,dx+\tan x\,dy=0$

Determine the order and degree of $\displaystyle y\sec^2x\,dx+\tan x\,dy=0$.

**Source:** Elements Exercise 11(a), Q1(i) · PDF p. 91 / printed p. 331.

**Answer**

Divide by $dx$ and rearrange: $dy/dx=-y\sec^2x/\tan x$. The highest derivative is $y'$ (order 1), and it occurs to the first power (degree 1).

### 2 - Find the order and degree of $\displaystyle ay''=[1+(y')^2]^{3/2}$, where $a\ne0$

Find the order and degree of $\displaystyle ay''=[1+(y')^2]^{3/2}$, where $a\ne0$.

**Source:** Elements Exercise 11(a), Q1(iii) · PDF p. 91 / printed p. 331.

**Answer**

Square both sides: $a^2(y'')^2=[1+(y')^2]^3$. The highest derivative is $y''$, so the order is 2; its power is 2, so the degree is 2.

### 3 - Determine the order and degree of $\displaystyle \tan^{-1}\sqrt{y'}=x$

Determine the order and degree of $\displaystyle \tan^{-1}\sqrt{y'}=x$.

**Source:** Elements Exercise 11(a), Q1(iv) · PDF p. 91 / printed p. 331.

**Answer**

Taking tangent gives $\sqrt{y'}=\tan x$, and squaring gives $y'=\tan^2x$. The highest derivative is first order and appears to power 1. Order 1, degree 1.

### 4 - Find the order and degree of $\displaystyle \ln(y'')=y$

Find the order and degree of $\displaystyle \ln(y'')=y$.

**Source:** Elements Exercise 11(a), Q1(v) · PDF p. 91 / printed p. 331.

**Answer**

Exponentiate: $y''=e^y$. The highest derivative is $y''$ and its power is 1. Order 2, degree 1.

### 5 - Find the order and degree of $\displaystyle y''=\frac{3y+y'}{\sqrt{y''}}$

Find the order and degree of $\displaystyle y''=\frac{3y+y'}{\sqrt{y''}}$.

**Source:** Elements Exercise 11(a), Q1(vii) · PDF p. 91 / printed p. 331.

**Answer**

Multiply by $\sqrt{y''}$ and square: $(y'')^3=(3y+y')^2$. The highest derivative is second order and its power is 3. Order 2, degree 3.

### 6 - State the order and degree of $\displaystyle e^{y'}=x^2$

State the order and degree of $\displaystyle e^{y'}=x^2$.

**Source:** Elements Exercise 11(a), Q1(viii) · PDF p. 91 / printed p. 331.

**Answer**

The highest derivative is $y'$, so the order is 1. It occurs inside an exponential, and the equation cannot be made polynomial in derivatives. The degree is not defined.

### 7 - Solve $\displaystyle \frac{dy}{dx}=\frac{e^{2x}+1}{e^x}$

Solve $\displaystyle \frac{dy}{dx}=\frac{e^{2x}+1}{e^x}$.

**Source:** Elements Exercise 11(a), Q3(i) · PDF p. 92 / printed p. 332.

**Answer**

Simplify the right side: $e^x+e^{-x}$. Integrating, $y=\int(e^x+e^{-x})dx=e^x-e^{-x}+C$.

### 8 - Solve $\displaystyle \frac{dy}{dx}=x\cos x$

Solve $\displaystyle \frac{dy}{dx}=x\cos x$.

**Source:** Elements Exercise 11(a), Q3(ii) · PDF p. 92 / printed p. 332.

**Answer**

Integrate by parts: $y=\int x\cos x\,dx=x\sin x-\int\sin x\,dx=x\sin x+\cos x+C$.

### 9 - Solve $\displaystyle \frac{dy}{dx}=\frac{1}{x^2-7x+12}$

Solve $\displaystyle \frac{dy}{dx}=\frac{1}{x^2-7x+12}$.

**Source:** Elements Exercise 11(a), Q3(v) · PDF p. 92 / printed p. 332.

**Answer**

Factor and split: $1/[(x-3)(x-4)]=-1/(x-3)+1/(x-4)$. Integrating gives $y=\ln|x-4|-\ln|x-3|+C=\ln\left|\frac{x-4}{x-3}\right|+C$.

### 10 - Solve $\displaystyle \frac{dy}{du}=\frac{u+1}{\sqrt{3u^2+6u+5}}$

Solve $\displaystyle \frac{dy}{du}=\frac{u+1}{\sqrt{3u^2+6u+5}}$.

**Source:** Elements Exercise 11(a), Q3(vi) · PDF p. 92 / printed p. 332.

**Answer**

Let $w=3u^2+6u+5$, so $dw=6(u+1)du$. Then $y=\frac16\int w^{-1/2}dw=\frac13\sqrt{3u^2+6u+5}+C$.

## 3 Marks

### 1 - Solve $\displaystyle (x^2+3x+2)\,dy-dx=0$

Solve $\displaystyle (x^2+3x+2)\,dy-dx=0$.

**Source:** Elements Exercise 11(a), Q3(vii) · PDF p. 92 / printed p. 332.

**Answer**

Rearrange: $dy/dx=1/[(x+1)(x+2)]$. Partial fractions give $1/(x+1)-1/(x+2)$. Hence $y=\ln|x+1|-\ln|x+2|+C=\ln\left|\frac{x+1}{x+2}\right|+C$.

### 2 - Solve $\displaystyle \frac{dy}{dt}=\frac{\sin^{-1}t\,e^{\sin^{-1}t}}{\sqrt{1-t^2}}$

Solve $\displaystyle \frac{dy}{dt}=\frac{\sin^{-1}t\,e^{\sin^{-1}t}}{\sqrt{1-t^2}}$.

**Source:** Elements Exercise 11(a), Q3(viii) · PDF p. 92 / printed p. 332.

**Answer**

Put $u=\sin^{-1}t$, so $du=dt/\sqrt{1-t^2}$. Then $y=\int ue^u du=e^u(u-1)+C=e^{\sin^{-1}t}(\sin^{-1}t-1)+C$.

### 3 - Solve $\displaystyle \frac{dy}{dx}=y+2$

Solve $\displaystyle \frac{dy}{dx}=y+2$.

**Source:** Elements Exercise 11(a), Q4(i) · PDF p. 92 / printed p. 332.

**Answer**

Separate: $dy/(y+2)=dx$. Integrate to obtain $\ln|y+2|=x+C$. Therefore $y+2=Ce^x$ after absorbing sign into the arbitrary constant.

### 4 - Solve $\displaystyle \frac{dy}{dt}=\sqrt{1-y^2}$

Solve $\displaystyle \frac{dy}{dt}=\sqrt{1-y^2}$.

**Source:** Elements Exercise 11(a), Q4(ii) · PDF p. 92 / printed p. 332.

**Answer**

Separate: $dy/\sqrt{1-y^2}=dt$. Integration gives $\sin^{-1}y=t+C$, on intervals where the separation is valid. The constant solutions $y=\pm1$ can also be checked directly.

### 5 - Solve $\displaystyle \frac{dy}{dz}=\sec y$

Solve $\displaystyle \frac{dy}{dz}=\sec y$.

**Source:** Elements Exercise 11(a), Q4(iii) · PDF p. 92 / printed p. 332.

**Answer**

Rearrange: $\cos y\,dy=dz$. Integrating gives $\sin y=z+C$.

### 6 - Solve $\displaystyle \frac{dy}{dx}=e^y$

Solve $\displaystyle \frac{dy}{dx}=e^y$.

**Source:** Elements Exercise 11(a), Q4(iv) · PDF p. 92 / printed p. 332.

**Answer**

Separate: $e^{-y}dy=dx$. Integrate: $-e^{-y}=x+C$, or $e^{-y}+x=C_1$ after renaming the constant.

### 7 - Solve $\displaystyle \frac{dy}{dx}=(x^2+1)(y^2+1)$

Solve $\displaystyle \frac{dy}{dx}=(x^2+1)(y^2+1)$.

**Source:** Elements Exercise 11(a), Q5(i) · PDF p. 92 / printed p. 332.

**Answer**

Separate: $dy/(1+y^2)=(1+x^2)dx$. Integrate: $\tan^{-1}y=x+x^3/3+C$.

### 8 - Solve $\displaystyle \frac{dy}{dt}=e^{2t+3y}$

Solve $\displaystyle \frac{dy}{dt}=e^{2t+3y}$.

**Source:** Elements Exercise 11(a), Q5(ii) · PDF p. 92 / printed p. 332.

**Answer**

Separate: $e^{-3y}dy=e^{2t}dt$. Integrating gives $-e^{-3y}/3=e^{2t}/2+C$. Multiplying and absorbing constants yields $2e^{-3y}+3e^{2t}=C_1$.

### 9 - Solve $\displaystyle \frac{dy}{dz}=\frac{\sqrt{1-y^2}}{\sqrt{1-z^2}}$

Solve $\displaystyle \frac{dy}{dz}=\frac{\sqrt{1-y^2}}{\sqrt{1-z^2}}$.

**Source:** Elements Exercise 11(a), Q5(iii) · PDF p. 92 / printed p. 332.

**Answer**

Separate: $dy/\sqrt{1-y^2}=dz/\sqrt{1-z^2}$. Integrating both sides gives $\sin^{-1}y=\sin^{-1}z+C$.

### 10 - Solve $\displaystyle \frac{dy}{dx}=\frac{x\ln x}{3y^2+4y}$ for $x>0$

Solve $\displaystyle \frac{dy}{dx}=\frac{x\ln x}{3y^2+4y}$ for $x>0$.

**Source:** Elements Exercise 11(a), Q5(iv) · PDF p. 92 / printed p. 332.

**Answer**

Separate: $(3y^2+4y)dy=x\ln x\,dx$. Integrate: $y^3+2y^2=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C$, using integration by parts on the right.

## 5 Marks

### 1 - Solve $\displaystyle y'+y=e^{-x}$

Solve $\displaystyle y'+y=e^{-x}$.

**Source:** Elements Exercise 11(b), Q1 · PDF p. 97 / printed p. 337.

**Answer**

Here $P=1$, so IF $=e^x$. Multiplying gives $(e^xy)'=1$. Integrating: $e^xy=x+C$. Hence $y=e^{-x}(x+C)$.

### 2 - Solve $\displaystyle (x^2-1)y'+2xy=1$

Solve $\displaystyle (x^2-1)y'+2xy=1$.

**Source:** Elements Exercise 11(b), Q2 · PDF p. 97 / printed p. 337.

**Answer**

Divide by $x^2-1$: $y'+\frac{2x}{x^2-1}y=\frac1{x^2-1}$. IF $=e^{\int 2x/(x^2-1)dx}=x^2-1$ on a suitable interval. Then $[(x^2-1)y]'=1$, so $(x^2-1)y=x+C$ and $y=(x+C)/(x^2-1)$.

### 3 - Solve $\displaystyle (1-x^2)y'+2xy=x\sqrt{1-x^2}$

Solve $\displaystyle (1-x^2)y'+2xy=x\sqrt{1-x^2}$.

**Source:** Elements Exercise 11(b), Q3 · PDF p. 97 / printed p. 337.

**Answer**

Normalize: $y'+\frac{2x}{1-x^2}y=\frac{x}{\sqrt{1-x^2}}$. IF $=1/(1-x^2)$. Thus $\left(\frac{y}{1-x^2}\right)'=\frac{x}{(1-x^2)^{3/2}}$. Integrate: $y/(1-x^2)=1/\sqrt{1-x^2}+C$, hence $y=\sqrt{1-x^2}+C(1-x^2)$ on $|x|<1$.

### 4 - Solve $\displaystyle (1+x^2)y'+2xy=\cos x$

Solve $\displaystyle (1+x^2)y'+2xy=\cos x$.

**Source:** Elements Exercise 11(b), Q5 · PDF p. 97 / printed p. 337.

**Answer**

Normalize: $y'+\frac{2x}{1+x^2}y=\frac{\cos x}{1+x^2}$. IF $=1+x^2$. Therefore $[(1+x^2)y]'=\cos x$. Integrate: $(1+x^2)y=\sin x+C$, so $y=(\sin x+C)/(1+x^2)$.

### 5 - Solve $\displaystyle y'+\frac{y}{x}=x^2$, given $y(1)=1$

Solve $\displaystyle y'+\frac{y}{x}=x^2$, given $y(1)=1$.

**Source:** Elements Exercise 11(b), Q16 · PDF p. 97 / printed p. 337.

**Answer**

Here IF $=e^{\int1/x\,dx}=x$ for $x>0$. Then $(xy)'=x^3$. Integrate: $xy=x^4/4+C$. From $y(1)=1$, $C=3/4$. Thus $y=x^3/4+3/(4x)$.

### 6 - Solve $\displaystyle y'+2y\tan x=\sin x$, given $y(\pi/3)=0$

Solve $\displaystyle y'+2y\tan x=\sin x$, given $y(\pi/3)=0$.

**Source:** Elements Exercise 11(b), Q17 · PDF p. 97 / printed p. 337.

**Answer**

IF $=e^{\int2\tan x\,dx}=\sec^2x$. Multiplying gives $(y\sec^2x)'=\sin x\sec^2x=(\sec x)'$. Hence $y\sec^2x=\sec x+C$, or $y=\cos x+C\cos^2x$. At $x=\pi/3$, $0=1/2+C/4$, so $C=-2$ and $y=\cos x-2\cos^2x$.

### 7 - Solve $\displaystyle (x+y)\,dy+(x-y)\,dx=0$

Solve $\displaystyle (x+y)\,dy+(x-y)\,dx=0$.

**Source:** Elements Exercise 11(c), Q1 · PDF p. 101 / printed p. 341.

**Answer**

Write $dy/dx=(y-x)/(x+y)$. Put $y=vx$, so $v+xv'= (v-1)/(v+1)$ and $xv'=-(1+v^2)/(1+v)$. Separate: $(1+v)/(1+v^2)dv=-dx/x$. Integrating gives $\frac12\ln(1+v^2)+\tan^{-1}v=-\ln|x|+C$. Substitute $v=y/x$ and simplify: $\frac12\ln(x^2+y^2)+\tan^{-1}(y/x)=C_1$ on a chosen branch.

### 8 - Solve $\displaystyle \frac{dy}{dx}=\frac12\left(\frac yx+\frac{y^2}{x^2}\right)$

Solve $\displaystyle \frac{dy}{dx}=\frac12\left(\frac yx+\frac{y^2}{x^2}\right)$.

**Source:** Elements Exercise 11(c), Q2 · PDF p. 101 / printed p. 341.

**Answer**

Put $y=vx$, so $dy/dx=v+xv'$. Then $xv'=\frac12v(v-1)$. Separate: $2/[v(v-1)]dv=dx/x$. Partial fractions give $2[-1/v+1/(v-1)]dv=dx/x$. Integrating and exponentiating gives $[(v-1)/v]^2=Cx$. Substitute $v=y/x$: $[(y-x)/y]^2=Cx$.

### 9 - Solve $\displaystyle (x^2-y^2)\,dx+2xy\,dy=0$

Solve $\displaystyle (x^2-y^2)\,dx+2xy\,dy=0$.

**Source:** Elements Exercise 11(c), Q3 · PDF p. 101 / printed p. 341.

**Answer**

Write $dy/dx=(y^2-x^2)/(2xy)$. Put $y=vx$: $v+xv'=(v^2-1)/(2v)$, hence $xv'=-(1+v^2)/(2v)$. Separate: $2v/(1+v^2)dv=-dx/x$. Integrate: $\ln(1+v^2)=-\ln|x|+C$. Thus $x(1+v^2)=C_1$, giving $x^2+y^2=C_1x$.

### 10 - Solve $\displaystyle x\frac{dy}{dx}+\sqrt{x^2+y^2}=y$, taking $x>0$

Solve $\displaystyle x\frac{dy}{dx}+\sqrt{x^2+y^2}=y$, taking $x>0$.

**Source:** Elements Exercise 11(c), Q4 · PDF p. 101 / printed p. 341.

**Answer**

Put $y=vx$. Then $x(v+xv')+x\sqrt{1+v^2}=vx$, so $xv'=-\sqrt{1+v^2}$. Separate and integrate: $\int dv/\sqrt{1+v^2}=-\int dx/x$, giving $\sinh^{-1}v=-\ln x+C$. Since $\sinh^{-1}v=\ln(v+\sqrt{1+v^2})$, rearrangement gives $x(v+\sqrt{1+v^2})=C_1$. Replace $v=y/x$ and use $x>0$: $y+\sqrt{x^2+y^2}=C_1$.

