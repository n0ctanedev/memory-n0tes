---
title: "Applications of the Integrals — Boards Questions"
description: "Direct Elements of Mathematics, Class XII exercise tasks retained within the CHSE standard-curve boundary."
sidebar:
  label: "Boards Questions"
  order: 5
---

# Applications of the Integrals — Boards Questions

## Sections

- [Exercise 10 standard-curve tasks](#exercise-10-standard-curve-tasks)
- [Source coverage note](#source-coverage-note)

The tasks below are direct Elements of Mathematics, Class XII, Chapter 10, Exercise 10 prompts/subparts. The original multi-part question identities are retained. Parts involving curves outside the CHSE standard-form boundary are not moved into Board scope.

## Exercise 10 standard-curve tasks

### Q01 — Elements Exercise 10, Question 3 (CHSE-compatible subparts)

**Elements · Chapter 10 · Exercise 10 · Q3(i)–(iii)**

Find the areas enclosed by the following standard curves / boundaries:

1. The ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$.
2. The circle $x^2+y^2=2ax$.
3. The parabola $y^2=4x$ and the double ordinate through $(3,0)$.

**Solution**

1. The ellipse has semi-axes $a,b$, so its area is $\pi ab$.
2. Completing the square gives $(x-a)^2+y^2=a^2$. The circle radius is $a$, so its area is $\pi a^2$.
3. The double ordinate is $x=3$; the parabola gives $y=\pm2\sqrt3$. Horizontal strips give
   $
   \begin{aligned}
   A&=\int_{-2\sqrt3}^{2\sqrt3}\left(3-\frac{y^2}{4}\right)dy\\
   &=12\sqrt3-4\sqrt3=8\sqrt3.
   \end{aligned}
   $

### Q02 — Elements Exercise 10, Question 4 (CHSE-compatible subparts)

**Elements · Chapter 10 · Exercise 10 · Q4(i), (iii) and (iv)**

Find the required areas for the following standard-curve regions:

1. The circle $x^2+y^2=4$ divided by the line $x+\sqrt3y=2$.
2. The region enclosed by $y^2=4ax$ and $x^2=4ay$.
3. The common region bounded by $y^2=x$ and $x^2+y^2=2x$.

**Solution**

1. The line is at distance $d=2/\sqrt{1+3}=1$ from the centre. With radius 2, the minor-segment angle is $2\cos^{-1}(1/2)=2\pi/3$. Sector minus triangle:
   $
   A=\frac12(2^2)\frac{2\pi}{3}-\frac12(2^2)\sin\frac{2\pi}{3}
   =\frac{4\pi}{3}-\sqrt3.
   $
2. Intersections are $(0,0)$ and $(4a,4a)$. In the first quadrant, upper minus lower:
   $
   \begin{aligned}
   A&=\int_0^{4a}\left(2\sqrt{ax}-\frac{x^2}{4a}\right)dx\\
   &=\frac{32a^2}{3}-\frac{16a^2}{3}=\frac{16a^2}{3}.
   \end{aligned}
   $
3. For $-1\le y\le1$, the left boundary is $x=y^2$ and the right circle boundary is $x=1+\sqrt{1-y^2}$:
   $
   \begin{aligned}
   A&=\int_{-1}^1\left(1+\sqrt{1-y^2}-y^2\right)dy\\
   &=2+\frac\pi2-\frac23=\frac\pi2+\frac43.
   \end{aligned}
   $

## Source coverage note

Only two numbered multi-part Exercise 10 stems were identified with CHSE-compatible standard-curve subparts in the source audit. The page preserves the parent exercise identities; the individual listed subparts do **not** count as separate questions. Therefore this is not a complete 30-question Board bank. Reaching 30 would require splitting shared stems, importing out-of-scope curves, inventing/adapting textbook items or replacing Elements with another source, all of which conflict with the current Maths Board rules. The gap must remain explicit rather than being disguised as completion.
