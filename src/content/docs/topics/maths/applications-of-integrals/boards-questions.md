---
title: "Applications of the Integrals — Board Questions"
description: "30 exact CHSE-style written-response questions from Elements, the Odisha Government workbook and NCERT Exemplar, with worked solutions."
sidebar:
  label: "Boards Questions"
  order: 5
---

# Applications of the Integrals — Board Questions

**30 distinct written-response questions · all answers worked · no annual CHSE PYQ claims.** The bank follows the source sequence: all 16 Elements Exercise 10 questions first, then six distinct Odisha Government workbook questions, then eight distinct NCERT Exemplar questions. Mark labels are suggested answer depth, not official CHSE allocations.

## Quick navigation

[2 Marks](#2-marks) · [3 Marks](#3-marks) · [5 Marks](#5-marks)

## 2 Marks

### 1 - Exponential curve
**Elements · Chapter 10 · Exercise 10 · Q1(i)**

Find the area between $y=e^x$ and the $x$-axis from $x=2$ to $x=4$.

**Solution**

$
\begin{aligned}
A&=\int_2^4 e^x\,dx\\
&=\left[e^x\right]_2^4\\
&=e^4-e^2.
\end{aligned}
$

### 2 - Quadratic curve
**Elements · Chapter 10 · Exercise 10 · Q1(ii)**

Find the area bounded by $y=x^2$, the $x$-axis and $x=1$.

**Solution**

$
\begin{aligned}
A&=\int_0^1 x^2\,dx\\
&=\left[\frac{x^3}{3}\right]_0^1\\
&=\frac13.
\end{aligned}
$

### 3 - Reciprocal curve
**Elements · Chapter 10 · Exercise 10 · Q1(iii)**

For $xy=a^2$ and $0<\alpha<\beta$, find the area above the $x$-axis between the ordinates $x=\alpha$ and $x=\beta$.

**Solution**

Since $y=a^2/x$,

$
\begin{aligned}
A&=\int_\alpha^\beta \frac{a^2}{x}\,dx\\
&=a^2\left[\ln x\right]_\alpha^\beta\\
&=a^2\ln\left(\frac{\beta}{\alpha}\right).
\end{aligned}
$

### 4 - Sine curve
**Elements · Chapter 10 · Exercise 10 · Q1(iv)**

Find the area under $y=\sin x$ and above the $x$-axis up to $x=\pi/2$.

**Solution**

$
\begin{aligned}
A&=\int_0^{\pi/2}\sin x\,dx\\
&=\left[-\cos x\right]_0^{\pi/2}\\
&=1.
\end{aligned}
$

### 5 - Exponential curve with horizontal limits
**Elements · Chapter 10 · Exercise 10 · Q2(i)**

Find the area enclosed by $y=e^x$, the line $x=0$, and the ordinates $y=2$ and $y=3$.

**Solution**

Write the curve as $x=\ln y$. A horizontal strip has width $\ln y$:

$
\begin{aligned}
A&=\int_2^3 \ln y\,dy\\
&=\left[y\ln y-y\right]_2^3\\
&=3\ln3-2\ln2-1.
\end{aligned}
$

### 6 - Right-opening parabola
**Elements · Chapter 10 · Exercise 10 · Q2(ii)**

Find the area enclosed by $y^2=x$, $x=0$, and $y=1$.

**Solution**

Use horizontal strips. The right boundary is $x=y^2$, and the left boundary is $x=0$:

$
\begin{aligned}
A&=\int_0^1(y^2-0)\,dy\\
&=\left[\frac{y^3}{3}\right]_0^1\\
&=\frac13.
\end{aligned}
$

### 7 - Reciprocal curve with horizontal strips
**Elements · Chapter 10 · Exercise 10 · Q2(iii)**

For $xy=a^2$ and $0<\alpha<\beta$, find the area between the curve, the $y$-axis, and the lines $y=\alpha$ and $y=\beta$.

**Solution**

Write $x=a^2/y$. The horizontal strip width is $a^2/y$:

$
\begin{aligned}
A&=\int_\alpha^\beta \frac{a^2}{y}\,dy\\
&=a^2\left[\ln y\right]_\alpha^\beta\\
&=a^2\ln\left(\frac{\beta}{\alpha}\right).
\end{aligned}
$

### 8 - Semicubical parabola
**Elements · Chapter 10 · Exercise 10 · Q2(iv)**

Find the area enclosed by $y^2=x^3$, $x=0$, and $y=1$ in the first quadrant.

**Solution**

For $0\le y\le1$, the curve is $x=y^{2/3}$. Thus:

$
\begin{aligned}
A&=\int_0^1 y^{2/3}\,dy\\
&=\left[\frac35y^{5/3}\right]_0^1\\
&=\frac35.
\end{aligned}
$

### 9 - Area under a straight line on a symmetric interval
**Official source · Odisha Government Workbook-Cum-Question Bank, Chapter 9, Group B, Q2.** [Official workbook PDF](https://stsc.odisha.gov.in/sites/default/files/2022-03/3_Class_XII_Mathematics_CHSE_Workbook.pdf#page=152)

Find the area bounded by $y=x$, the $x$-axis and the ordinates $x=-2$ and $x=2$.

**Solution**
$
A=\int_{-2}^{0}(-x)\,dx+\int_0^2x\,dx=2+2=4\text{ sq units.}
$

## 3 Marks

### 1 - Circle
**Elements · Chapter 10 · Exercise 10 · Q3(ii)**

Find the area of the circle $x^2+y^2=2ax$, for $a>0$.

**Solution**

Complete the square:

$
(x-a)^2+y^2=a^2.
$

The centre is $(a,0)$ and the radius is $a$. Therefore:

$
\boxed{A=\pi a^2}
$

### 2 - Parabolic segment
**Elements · Chapter 10 · Exercise 10 · Q3(iii)**

Find the area of the part of $y^2=4x$ cut off by the double ordinate through $(3,0)$.

**Solution**

The double ordinate is $x=3$. The endpoints satisfy $y^2=12$, so $y=\pm2\sqrt3$. Using horizontal strips:

$
\begin{aligned}
A&=\int_{-2\sqrt3}^{2\sqrt3}\left(3-\frac{y^2}{4}\right)dy\\
&=\left[3y-\frac{y^3}{12}\right]_{-2\sqrt3}^{2\sqrt3}\\
&=8\sqrt3.
\end{aligned}
$

### 3 - Semicubical-parabola segment
**Elements · Chapter 10 · Exercise 10 · Q3(iv)**

Find the area bounded by $y^2=x^3$ and the double ordinate through $(2,0)$.

**Solution**

The double ordinate is $x=2$, and the curve meets it at $y=\pm2\sqrt2$. By symmetry about the $x$-axis:

$
\begin{aligned}
A&=2\int_0^{2\sqrt2}\left(2-y^{2/3}\right)dy\\
&=2\left[2y-\frac35y^{5/3}\right]_0^{2\sqrt2}\\
&=\frac{16\sqrt2}{5}.
\end{aligned}
$

### 4 - Circle divided by a line
**Elements · Chapter 10 · Exercise 10 · Q4(i)**

Find the two regions into which the circle $x^2+y^2=4$ is divided by the line $x+\sqrt3y=2$.

**Solution**

The circle has centre $(0,0)$ and radius $r=2$. The perpendicular distance of the line from the centre is:

$
d=\frac{2}{\sqrt{1+3}}=1.
$

If $\theta$ is the minor central angle, then $d=r\cos(\theta/2)$, giving $\theta=2\pi/3$.

The minor region is the sector minus the isosceles triangle:

$
\begin{aligned}
A_{\text{minor}}
&=\frac12(2)^2\frac{2\pi}{3}
-\frac12(2)^2\sin\frac{2\pi}{3}\\
&=\frac{4\pi}{3}-\sqrt3.
\end{aligned}
$

Subtracting from the full circle:

$
\begin{aligned}
A_{\text{major}}&=4\pi-A_{\text{minor}}\\
&=\frac{8\pi}{3}+\sqrt3.
\end{aligned}
$

### 5 - Parabola and straight line
**Official source · Odisha Government Workbook-Cum-Question Bank, Chapter 9, Group B, Q1.** [Official workbook PDF](https://stsc.odisha.gov.in/sites/default/files/2022-03/3_Class_XII_Mathematics_CHSE_Workbook.pdf#page=152)

Find the area enclosed by $y^2=4x$ and $y=2x$.

**Solution**

The intersections satisfy $4x^2=4x$, so $x=0,1$ and $y=0,2$.

$
\begin{aligned}
A&=\int_0^1(2\sqrt{x}-2x)\,dx\\
&=\left[\frac43x^{3/2}-x^2\right]_0^1\\
&=\frac13\text{ sq unit.}
\end{aligned}
$

### 6 - Parabola and line with two intersections
**Official source · Odisha Government Workbook-Cum-Question Bank, Chapter 9, Group B, Q3.** [Official workbook PDF](https://stsc.odisha.gov.in/sites/default/files/2022-03/3_Class_XII_Mathematics_CHSE_Workbook.pdf#page=152)

Find the area enclosed by $y=4x-1$ and $y^2=2x$.

**Solution**

The intersections satisfy $x=y^2/2$ and $y=4x-1$, giving $2y^2-y-1=0$ and $y=-1/2,1$. Thus

$
\begin{aligned}
A&=\int_{-1/2}^{1}\left(\frac{y+1}{4}-\frac{y^2}{2}\right)dy\\
&=\left[\frac{y^2}{8}+\frac y4-\frac{y^3}{6}\right]_{-1/2}^{1}\\
&=\frac9{32}\text{ sq unit.}
\end{aligned}
$
The workbook's printed key lists $1/4$; direct evaluation of the printed curves gives $9/32$, so the worked answer corrects that key entry.

### 7 - Elliptic segment cut by an ordinate
**Official source · Odisha Government Workbook-Cum-Question Bank, Chapter 9, Group C, Q3.** [Official workbook PDF](https://stsc.odisha.gov.in/sites/default/files/2022-03/3_Class_XII_Mathematics_CHSE_Workbook.pdf#page=152)

Find the area of the portion of the ellipse $\frac{x^2}{12}+\frac{y^2}{16}=1$ between its major axis and the double ordinate $x=3$.

**Solution**
$
A=2\int_0^3 4\sqrt{1-\frac{x^2}{12}}\,dx.
$
Put $x=2\sqrt3\sin\theta$; the upper limit is $\theta=\pi/3$:

$
\begin{aligned}
A&=16\sqrt3\left[\frac\theta2+\frac{\sin2\theta}{4}\right]_0^{\pi/3}\\
&=6+\frac{8\sqrt3\pi}{3}\text{ sq units.}
\end{aligned}
$

### 8 - Area of a semicubical region
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Solved Example 2.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=171)

Find the area bounded by $ay^2=x^3$, the $y$-axis and the lines $y=a$ and $y=2a$.

**Solution**

$
\begin{aligned}
A&=\int_a^{2a}a^{1/3}y^{2/3}\,dy\\
&=\frac35a^{1/3}\left[(2a)^{5/3}-a^{5/3}\right]\\
&=\frac35a^2(2^{5/3}-1)\text{ sq units.}
\end{aligned}
$

### 9 - Area between a parabola and an oblique line
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Solved Example 3.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=171)

Find the area bounded by $y^2=2x$ and $x-y=4$.

**Solution**

Write $x=y^2/2$ and $x=y+4$. Intersections satisfy $y^2=2y+8$, so $y=-2,4$:

$
\begin{aligned}
A&=\int_{-2}^{4}\left(y+4-\frac{y^2}{2}\right)dy\\
&=18\text{ sq units.}
\end{aligned}
$

### 10 - Area between a cubic and a straight line
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Short Answer Q3.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=177)

Find the area enclosed by $y=x^3$, $y=x+6$ and the $y$-axis.

**Solution**

The curves meet at $x=2$ in the non-negative region:

$
\begin{aligned}
A&=\int_0^2(x+6-x^3)\,dx\\
&=\left[\frac{x^2}{2}+6x-\frac{x^4}{4}\right]_0^2\\
&=10\text{ sq units.}
\end{aligned}
$

### 11 - Area between a parabola and a line
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Short Answer Q6.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=177)

Find the area enclosed by $y=x^2$ and $y=x+2$.

**Solution**

The intersections satisfy $x^2=x+2$, so $x=-1,2$:

$
A=\int_{-1}^{2}(x+2-x^2)\,dx=\frac92\text{ sq units.}
$

### 12 - Area under a semicircle
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Short Answer Q8.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=177)

Find the area under $y=\sqrt{4-x^2}$ between $x=0$ and $x=2$.

**Solution**

$
\begin{aligned}
A&=\int_0^2\sqrt{4-x^2}\,dx\\
&=\frac14\pi(2)^2=\pi\text{ sq units.}
\end{aligned}
$

### 13 - Area under a shifted square-root curve
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Short Answer Q11.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=177)

Find the area under $y=\sqrt{x-1}$ between $x=1$ and $x=5$.

**Solution**

$
\begin{aligned}
A&=\int_1^5\sqrt{x-1}\,dx\\
&=\left[\frac23(x-1)^{3/2}\right]_1^5\\
&=\frac{16}{3}\text{ sq units.}
\end{aligned}
$

### 14 - Ellipse
**Elements · Chapter 10 · Exercise 10 · Q3(i)**

Determine the total area inside the ellipse
$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$, where $a,b>0$.

**Solution**

The ellipse is symmetric about both coordinate axes. Its first-quadrant area is:

$
\begin{aligned}
A_1&=\int_0^a b\sqrt{1-\frac{x^2}{a^2}}\,dx\\
&=ab\int_0^1\sqrt{1-u^2}\,du\\
&=\frac{\pi ab}{4}.
\end{aligned}
$

All four quadrants have equal area, so:

$
\boxed{A=4A_1=\pi ab}
$

### 15 - Area bounded by a line and a circle in the first quadrant
**Official source · Odisha Government Workbook-Cum-Question Bank, Chapter 9, Group B, Q4.** [Official workbook PDF](https://stsc.odisha.gov.in/sites/default/files/2022-03/3_Class_XII_Mathematics_CHSE_Workbook.pdf#page=152)

Find the area enclosed in the first quadrant by the $x$-axis, the line $y=x$ and the circle $x^2+y^2=32$.

**Solution**

The line meets the circle at $(4,4)$, and the circle meets the positive $x$-axis at $(4\sqrt2,0)$. Split at $x=4$:

$
\begin{aligned}
A&=\int_0^4x\,dx+\int_4^{4\sqrt2}\sqrt{32-x^2}\,dx\\
&=8+(4\pi-8)=4\pi\text{ sq units.}
\end{aligned}
$

### 16 - Ellipse segment cut by a chord
**Official source · Odisha Government Workbook-Cum-Question Bank, Chapter 9, Group C, Q5.** [Official workbook PDF](https://stsc.odisha.gov.in/sites/default/files/2022-03/3_Class_XII_Mathematics_CHSE_Workbook.pdf#page=152)

Find the smaller region bounded by the ellipse $\frac{x^2}{9}+\frac{y^2}{4}=1$ and the line $\frac{x}{3}+\frac{y}{2}=1$.

**Solution**

The chord joins $(3,0)$ and $(0,2)$. The required segment is the first-quadrant quarter of the ellipse minus the right triangle below the chord:

$
\begin{aligned}
A&=\frac14(\pi\cdot3\cdot2)-\frac12(3)(2)\\
&=\frac32(\pi-2)\text{ sq units.}
\end{aligned}
$

### 17 - Area between a parabola and a straight line
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Solved Example 6.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=173)

Find the area enclosed by $y=\frac{3x^2}{4}$ and $3x-2y+12=0$.

**Solution**

The intersections satisfy $3x^2-6x-24=0$, so $x=-2,4$:

$
\begin{aligned}
A&=\int_{-2}^{4}\left(\frac{3x+12}{2}-\frac{3x^2}{4}\right)dx\\
&=\left[\frac{3x^2}{4}+6x-\frac{x^3}{4}\right]_{-2}^{4}\\
&=27\text{ sq units.}
\end{aligned}
$

### 18 - Area of a triangle by integration
**Published practice · NCERT Exemplar Class XII Mathematics, Chapter 8, Long Answer Q18.** [NCERT Exemplar chapter](https://delan5sxrj8jj.cloudfront.net/NCERT-Exemplar/Class-12/Mathematics/NCERT-Exemplar---Mathematics---Class-12.pdf#page=177)

Using integration, find the area of the triangle with vertices $(-1,1)$, $(0,5)$ and $(3,2)$.

**Solution**

The side equations are $y=4x+5$ on $[-1,0]$, $y=-x+5$ on $[0,3]$, and $y=(x+5)/4$ as the lower boundary:

$
\begin{aligned}
A&=\int_{-1}^{0}\left(4x+5-\frac{x+5}{4}\right)dx\\
&\quad+\int_0^3\left(-x+5-\frac{x+5}{4}\right)dx\\
&=\frac{15}{8}+\frac{45}{8}=\frac{15}{2}\text{ sq units.}
\end{aligned}
$

## 5 Marks

### 1 - Sine and cosine
**Elements · Chapter 10 · Exercise 10 · Q4(ii)**

Find the area between $y=\cos x$ and $y=\sin x$, bounded by $x=0$.

**Solution**

The curves meet when $\cos x=\sin x$, i.e. at $x=\pi/4$. On this interval, cosine is above sine:

$
\begin{aligned}
A&=\int_0^{\pi/4}(\cos x-\sin x)\,dx\\
&=\left[\sin x+\cos x\right]_0^{\pi/4}\\
&=\sqrt2-1.
\end{aligned}
$

### 2 - Two parabolas
**Elements · Chapter 10 · Exercise 10 · Q4(iii)**

Find the area enclosed by $y^2=4ax$ and $x^2=4ay$, for $a>0$.

**Solution**

The curves intersect at $(0,0)$ and $(4a,4a)$. In the first quadrant:

$
\begin{aligned}
y_{\text{upper}}&=2\sqrt{ax},\\
y_{\text{lower}}&=\frac{x^2}{4a}.
\end{aligned}
$

Hence:

$
\begin{aligned}
A&=\int_0^{4a}\left(2\sqrt{ax}-\frac{x^2}{4a}\right)dx\\
&=\frac{32a^2}{3}-\frac{16a^2}{3}\\
&=\frac{16a^2}{3}.
\end{aligned}
$

### 3 - Parabola and circle
**Elements · Chapter 10 · Exercise 10 · Q4(iv)**

Find the common area of $y^2=x$ and $x^2+y^2=2x$.

**Solution**

The circle is $(x-1)^2+y^2=1$. Their intersections are $(0,0)$ and $(1,\pm1)$. For $-1\le y\le1$, the left boundary is $x=y^2$, and the right boundary is $x=1+\sqrt{1-y^2}$:

$
\begin{aligned}
A&=\int_{-1}^{1}\left(1+\sqrt{1-y^2}-y^2\right)dy\\
&=2+\frac\pi2-\frac23\\
&=\frac\pi2+\frac43.
\end{aligned}
$

## Source and syllabus note

- This page contains all 16 subparts in *Elements of Mathematics, Class XII*, Chapter 10, Exercise 10. There are no repeated entries and no invented questions.
- The CHSE syllabus describes areas under simple curves, particularly lines, circles, parabolas and ellipses in standard form. The full Elements exercise also includes exponential, trigonometric and $y^2=x^3$ questions. They are retained because they are actual textbook exercise questions; their inclusion does not claim that every subpart is within the current CHSE examination scope.
- These are textbook practice questions, not authenticated annual CHSE paper questions or JEE PYQs. See [Resources](/topics/maths/applications-of-integrals/resources/) for the textbook and syllabus references.
