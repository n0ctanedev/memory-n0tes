---
title: "Applications of the Integrals — Elements Exercise 10"
description: "All 16 distinct subparts from Elements of Mathematics Class XII, Chapter 10, Exercise 10, with worked solutions."
sidebar:
  label: "Boards Questions"
  order: 5
---

# Applications of the Integrals — Elements Exercise 10

## Sections

- [Q1 — Area under a curve](#q1--area-under-a-curve)
  - [Q01 — Exponential curve](#q01--exponential-curve)
  - [Q02 — Quadratic curve](#q02--quadratic-curve)
  - [Q03 — Reciprocal curve](#q03--reciprocal-curve)
  - [Q04 — Sine curve](#q04--sine-curve)
- [Q2 — Enclosed area](#q2--enclosed-area)
  - [Q05 — Exponential curve with horizontal limits](#q05--exponential-curve-with-horizontal-limits)
  - [Q06 — Right-opening parabola](#q06--right-opening-parabola)
  - [Q07 — Reciprocal curve with horizontal strips](#q07--reciprocal-curve-with-horizontal-strips)
  - [Q08 — Semicubical parabola](#q08--semicubical-parabola)
- [Q3 — Areas of curves](#q3--areas-of-curves)
  - [Q09 — Ellipse](#q09--ellipse)
  - [Q10 — Circle](#q10--circle)
  - [Q11 — Parabolic segment](#q11--parabolic-segment)
  - [Q12 — Semicubical-parabola segment](#q12--semicubical-parabola-segment)
- [Q4 — Areas between curves](#q4--areas-between-curves)
  - [Q13 — Circle divided by a line](#q13--circle-divided-by-a-line)
  - [Q14 — Sine and cosine](#q14--sine-and-cosine)
  - [Q15 — Two parabolas](#q15--two-parabolas)
  - [Q16 — Parabola and circle](#q16--parabola-and-circle)
- [Source and syllabus note](#source-and-syllabus-note)

This page includes **all 16 subparts** in *Elements of Mathematics, Class XII*, Chapter 10, Exercise 10: Q1(i–iv), Q2(i–iv), Q3(i–iv) and Q4(i–iv). Each subpart appears exactly once, with its own worked solution. Prompts are concise paraphrases; the original exercise/subpart locator is retained with every question.

These are textbook-exercise questions, **not annual CHSE paper questions or JEE PYQs**. The full exercise is retained even where a curve is broader than the current CHSE syllabus line on standard-form curves.

## Q1 — Area under a curve

### Q01 — Exponential curve

**Elements · Chapter 10 · Exercise 10 · Q1(i)**

Find the area between \(y=e^x\) and the \(x\)-axis from \(x=2\) to \(x=4\).

**Solution**

\[
\begin{aligned}
A&=\int_2^4 e^x\,dx\\
&=\left[e^x\right]_2^4\\
&=e^4-e^2.
\end{aligned}
\]

### Q02 — Quadratic curve

**Elements · Chapter 10 · Exercise 10 · Q1(ii)**

Find the area bounded by \(y=x^2\), the \(x\)-axis and \(x=1\).

**Solution**

\[
\begin{aligned}
A&=\int_0^1 x^2\,dx\\
&=\left[\frac{x^3}{3}\right]_0^1\\
&=\frac13.
\end{aligned}
\]

### Q03 — Reciprocal curve

**Elements · Chapter 10 · Exercise 10 · Q1(iii)**

For \(xy=a^2\) and \(0<\alpha<\beta\), find the area above the \(x\)-axis between the ordinates \(x=\alpha\) and \(x=\beta\).

**Solution**

Since \(y=a^2/x\),

\[
\begin{aligned}
A&=\int_\alpha^\beta \frac{a^2}{x}\,dx\\
&=a^2\left[\ln x\right]_\alpha^\beta\\
&=a^2\ln\left(\frac{\beta}{\alpha}\right).
\end{aligned}
\]

### Q04 — Sine curve

**Elements · Chapter 10 · Exercise 10 · Q1(iv)**

Find the area under \(y=\sin x\) and above the \(x\)-axis up to \(x=\pi/2\).

**Solution**

\[
\begin{aligned}
A&=\int_0^{\pi/2}\sin x\,dx\\
&=\left[-\cos x\right]_0^{\pi/2}\\
&=1.
\end{aligned}
\]

## Q2 — Enclosed area

### Q05 — Exponential curve with horizontal limits

**Elements · Chapter 10 · Exercise 10 · Q2(i)**

Find the area enclosed by \(y=e^x\), the line \(x=0\), and the ordinates \(y=2\) and \(y=3\).

**Solution**

Write the curve as \(x=\ln y\). A horizontal strip has width \(\ln y\):

\[
\begin{aligned}
A&=\int_2^3 \ln y\,dy\\
&=\left[y\ln y-y\right]_2^3\\
&=3\ln3-2\ln2-1.
\end{aligned}
\]

### Q06 — Right-opening parabola

**Elements · Chapter 10 · Exercise 10 · Q2(ii)**

Find the area enclosed by \(y^2=x\), \(x=0\), and \(y=1\).

**Solution**

Use horizontal strips. The right boundary is \(x=y^2\), and the left boundary is \(x=0\):

\[
\begin{aligned}
A&=\int_0^1(y^2-0)\,dy\\
&=\left[\frac{y^3}{3}\right]_0^1\\
&=\frac13.
\end{aligned}
\]

### Q07 — Reciprocal curve with horizontal strips

**Elements · Chapter 10 · Exercise 10 · Q2(iii)**

For \(xy=a^2\) and \(0<\alpha<\beta\), find the area between the curve, the \(y\)-axis, and the lines \(y=\alpha\) and \(y=\beta\).

**Solution**

Write \(x=a^2/y\). The horizontal strip width is \(a^2/y\):

\[
\begin{aligned}
A&=\int_\alpha^\beta \frac{a^2}{y}\,dy\\
&=a^2\left[\ln y\right]_\alpha^\beta\\
&=a^2\ln\left(\frac{\beta}{\alpha}\right).
\end{aligned}
\]

### Q08 — Semicubical parabola

**Elements · Chapter 10 · Exercise 10 · Q2(iv)**

Find the area enclosed by \(y^2=x^3\), \(x=0\), and \(y=1\) in the first quadrant.

**Solution**

For \(0\le y\le1\), the curve is \(x=y^{2/3}\). Thus:

\[
\begin{aligned}
A&=\int_0^1 y^{2/3}\,dy\\
&=\left[\frac35y^{5/3}\right]_0^1\\
&=\frac35.
\end{aligned}
\]

## Q3 — Areas of curves

### Q09 — Ellipse

**Elements · Chapter 10 · Exercise 10 · Q3(i)**

Determine the total area inside the ellipse
\(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\), where \(a,b>0\).

**Solution**

The ellipse is symmetric about both coordinate axes. Its first-quadrant area is:

\[
\begin{aligned}
A_1&=\int_0^a b\sqrt{1-\frac{x^2}{a^2}}\,dx\\
&=ab\int_0^1\sqrt{1-u^2}\,du\\
&=\frac{\pi ab}{4}.
\end{aligned}
\]

All four quadrants have equal area, so:

\[
\boxed{A=4A_1=\pi ab}
\]

### Q10 — Circle

**Elements · Chapter 10 · Exercise 10 · Q3(ii)**

Find the area of the circle \(x^2+y^2=2ax\), for \(a>0\).

**Solution**

Complete the square:

\[
(x-a)^2+y^2=a^2.
\]

The centre is \((a,0)\) and the radius is \(a\). Therefore:

\[
\boxed{A=\pi a^2}
\]

### Q11 — Parabolic segment

**Elements · Chapter 10 · Exercise 10 · Q3(iii)**

Find the area of the part of \(y^2=4x\) cut off by the double ordinate through \((3,0)\).

**Solution**

The double ordinate is \(x=3\). The endpoints satisfy \(y^2=12\), so \(y=\pm2\sqrt3\). Using horizontal strips:

\[
\begin{aligned}
A&=\int_{-2\sqrt3}^{2\sqrt3}\left(3-\frac{y^2}{4}\right)dy\\
&=\left[3y-\frac{y^3}{12}\right]_{-2\sqrt3}^{2\sqrt3}\\
&=8\sqrt3.
\end{aligned}
\]

### Q12 — Semicubical-parabola segment

**Elements · Chapter 10 · Exercise 10 · Q3(iv)**

Find the area bounded by \(y^2=x^3\) and the double ordinate through \((2,0)\).

**Solution**

The double ordinate is \(x=2\), and the curve meets it at \(y=\pm2\sqrt2\). By symmetry about the \(x\)-axis:

\[
\begin{aligned}
A&=2\int_0^{2\sqrt2}\left(2-y^{2/3}\right)dy\\
&=2\left[2y-\frac35y^{5/3}\right]_0^{2\sqrt2}\\
&=\frac{16\sqrt2}{5}.
\end{aligned}
\]

## Q4 — Areas between curves

### Q13 — Circle divided by a line

**Elements · Chapter 10 · Exercise 10 · Q4(i)**

Find the two regions into which the circle \(x^2+y^2=4\) is divided by the line \(x+\sqrt3y=2\).

**Solution**

The circle has centre \((0,0)\) and radius \(r=2\). The perpendicular distance of the line from the centre is:

\[
d=\frac{2}{\sqrt{1+3}}=1.
\]

If \(\theta\) is the minor central angle, then \(d=r\cos(\theta/2)\), giving \(\theta=2\pi/3\).

The minor region is the sector minus the isosceles triangle:

\[
\begin{aligned}
A_{\text{minor}}
&=\frac12(2)^2\frac{2\pi}{3}
-\frac12(2)^2\sin\frac{2\pi}{3}\\
&=\frac{4\pi}{3}-\sqrt3.
\end{aligned}
\]

Subtracting from the full circle:

\[
A_{\text{major}}=4\pi-A_{\text{minor}}
=\frac{8\pi}{3}+\sqrt3.
\]

### Q14 — Sine and cosine

**Elements · Chapter 10 · Exercise 10 · Q4(ii)**

Find the area between \(y=\cos x\) and \(y=\sin x\), bounded by \(x=0\).

**Solution**

The curves meet when \(\cos x=\sin x\), i.e. at \(x=\pi/4\). On this interval, cosine is above sine:

\[
\begin{aligned}
A&=\int_0^{\pi/4}(\cos x-\sin x)\,dx\\
&=\left[\sin x+\cos x\right]_0^{\pi/4}\\
&=\sqrt2-1.
\end{aligned}
\]

### Q15 — Two parabolas

**Elements · Chapter 10 · Exercise 10 · Q4(iii)**

Find the area enclosed by \(y^2=4ax\) and \(x^2=4ay\), for \(a>0\).

**Solution**

The curves intersect at \((0,0)\) and \((4a,4a)\). In the first quadrant:

\[
y_{\text{upper}}=2\sqrt{ax},
\qquad
y_{\text{lower}}=\frac{x^2}{4a}.
\]

Hence:

\[
\begin{aligned}
A&=\int_0^{4a}\left(2\sqrt{ax}-\frac{x^2}{4a}\right)dx\\
&=\frac{32a^2}{3}-\frac{16a^2}{3}\\
&=\frac{16a^2}{3}.
\end{aligned}
\]

### Q16 — Parabola and circle

**Elements · Chapter 10 · Exercise 10 · Q4(iv)**

Find the common area of \(y^2=x\) and \(x^2+y^2=2x\).

**Solution**

The circle is \((x-1)^2+y^2=1\). Their intersections are \((0,0)\) and \((1,\pm1)\). For \(-1\le y\le1\), the left boundary is \(x=y^2\), and the right boundary is \(x=1+\sqrt{1-y^2}\):

\[
\begin{aligned}
A&=\int_{-1}^{1}\left(1+\sqrt{1-y^2}-y^2\right)dy\\
&=2+\frac\pi2-\frac23\\
&=\frac\pi2+\frac43.
\end{aligned}
\]

## Source and syllabus note

- This page contains all 16 subparts in *Elements of Mathematics, Class XII*, Chapter 10, Exercise 10. There are no repeated entries and no invented questions.
- The CHSE syllabus describes areas under simple curves, particularly lines, circles, parabolas and ellipses in standard form. The full Elements exercise also includes exponential, trigonometric and \(y^2=x^3\) questions. They are retained because they are actual textbook exercise questions; their inclusion does not claim that every subpart is within the current CHSE examination scope.
- These are textbook practice questions, not authenticated annual CHSE paper questions or JEE PYQs. See [Resources](./resources/) for the textbook and syllabus references.
