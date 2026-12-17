---
title: "Vector Algebra — Boards Questions"
description: "Thirty worked problems mapped directly to Elements of Mathematics Part II, Chapter 12, Exercises 12(a)–12(c)."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Vector Algebra — Boards Questions

<small>30 textbook-exercise questions · Elements of Mathematics, Part II, Chapter 12 · Exercises 12(a)–12(c)</small>

## Sections

- [Direction, position and components](#direction-position-and-components)
- [Operations and section formula](#operations-and-section-formula)
- [Scalar product and projections](#scalar-product-and-projections)
- [Vector product and area](#vector-product-and-area)

**Source rule:** every question below maps to a numbered exercise item in *Elements of Mathematics*, Part II, Chapter 12. The question statements are transcribed from the 2017 Elements of Mathematics Class XII text with their exercise locators and original mathematical data retained. Worked solutions are written for revision. The objective multiple-choice items from Exercise 12(a), Question 1 are deliberately excluded from this written-response bank. No independently invented “probable” questions are included.

The textbook's Exercise 12(d) covers scalar/vector triple products. That material is kept in the Elements/JEE Advanced extension notes because it is not in the current CHSE Vector syllabus.

## Direction, position and components

### Q01 — Subtracting a vector from itself

<small>Elements · Exercise 12(a), Question 2(i)</small>

Rectify the mistakes, if any: $\vec a-\vec a=0$.

**Solution**

A vector subtracted from itself gives the null vector, not the scalar zero:

$\boxed{\vec a-\vec a=\vec 0}$.

### Q02 — Direction of the zero vector

<small>Elements · Exercise 12(a), Question 2(ii)</small>

Rectify the mistakes, if any: The vector $\overrightarrow{0}$ has unique direction.

**Solution**

The zero vector has magnitude zero. Since it has no non-zero direction, no direction can be uniquely assigned to it.

$
\boxed{|\vec0|=0,\qquad \text{direction of }\vec0\text{ is undefined}.}
$

### Q03 — Equality of unit vectors

<small>Elements · Exercise 12(a), Question 2(iii)</small>

Rectify the mistakes, if any: All unit vectors are equal.

**Solution**

A unit vector is any vector whose magnitude is $1$. Unit vectors may point in different directions, so they need not be equal.

$
\boxed{|\hat a|=1\text{ for every unit vector }\hat a.}
$

### Q04 — Equal magnitudes and equal vectors

<small>Elements · Exercise 12(a), Question 2(iv)</small>

Rectify the mistakes, if any: $|\vec a|=|\vec b|\Rightarrow\vec a=\vec b$.

**Solution**

Equal magnitudes do not ensure equal directions. For example, $\hat i$ and $-\hat i$ have the same magnitude but are unequal.

The valid implication is

$
\boxed{\vec a=\vec b\ \Longrightarrow\ |\vec a|=|\vec b|.}
$

### Q05 — Commutativity of vector subtraction

<small>Elements · Exercise 12(a), Question 2(v)</small>

Rectify the mistakes, if any: Subtraction of vectors is not commutative.

**Solution**

In general,

$
\vec a-\vec b\ne\vec b-\vec a,
$

because $\vec b-\vec a=-(\vec a-\vec b)$. Equality is possible only when both differences are the zero vector, i.e. $\vec a=\vec b$.


## Operations and section formula

### Q06 — Linear combination in two dimensions

<small>Elements · Exercise 12(a), Question 3(i)</small>

If $\vec a=(2,1)$, $\vec b=(-1,0)$, find $3\vec a+2\vec b$.

**Solution**

$
\begin{aligned}
3\vec a+2\vec b&=3(2,1)+2(-1,0)\\
&=(6,3)+(-2,0)\\
&=\boxed{(4,3)}.
\end{aligned}
$

### Q07 — Linear combination in three dimensions

<small>Elements · Exercise 12(a), Question 3(ii)</small>

If $\vec a=(1,1,1)$, $\vec b=(-1,3,0)$ and $\vec c=(2,0,2)$, find $\vec a+2\vec b-\frac12\vec c$.

**Solution**

$
\begin{aligned}
\vec a+2\vec b-\frac12\vec c&=(1,1,1)+(-2,6,0)-(1,0,1)\\
&=\boxed{(-2,7,0)}.
\end{aligned}
$

### Q08 — Sum of the directed sides of a square

<small>Elements · Exercise 12(a), Question 4</small>

If A, B, C and D are the vertices of a square, find $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DA}$.

**Solution**

Use head-to-tail addition:

$
\begin{aligned}
\overrightarrow{AB}+\overrightarrow{BC}&=\overrightarrow{AC},\\
\overrightarrow{AC}+\overrightarrow{CD}&=\overrightarrow{AD},\\
\overrightarrow{AD}+\overrightarrow{DA}&=\vec0.
\end{aligned}
$

Thus,

$
\boxed{\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DA}=\vec0}.
$

### Q09 — Vectors and lengths of triangle sides

<small>Elements · Exercise 12(a), Question 5(i)</small>

The given points A, B, C are the vertices of a triangle. Determine the vectors $\overrightarrow{AB}$, $\overrightarrow{BC}$ and $\overrightarrow{CA}$ and the lengths of these vectors in the following case:

(i) $A(4,5,5)$, $B(3,3,3)$, $C(1,2,5)$.

**Solution**

$
\begin{aligned}
\overrightarrow{AB}&=B-A=(-1,-2,-2),&
|\overrightarrow{AB}|&=\sqrt{1+4+4}=3,\\
\overrightarrow{BC}&=C-B=(-2,-1,2),&
|\overrightarrow{BC}|&=\sqrt{4+1+4}=3,\\
\overrightarrow{CA}&=A-C=(3,3,0),&
|\overrightarrow{CA}|&=\sqrt{9+9}=3\sqrt2.
\end{aligned}
$

Hence,

$
\boxed{\overrightarrow{AB}=(-1,-2,-2),\quad \overrightarrow{BC}=(-2,-1,2),\quad \overrightarrow{CA}=(3,3,0)}
$

with lengths $3,3,3\sqrt2$, respectively.

### Q10 — Position vector of a midpoint

<small>Elements · Exercise 12(a), Question 6</small>

Find the vector from origin to the midpoint of the vector $\overrightarrow{P_1P_2}$ joining the points $P_1(4,3)$ and $P_2(8,-5)$.

**Solution**

$
M=\left(\frac{4+8}{2},\frac{3-5}{2}\right)=(6,-1).
$

Therefore,

$
\boxed{\overrightarrow{OM}=6\hat i-\hat j}.
$

### Q11 — Position vectors of trisection points

<small>Elements · Exercise 12(a), Question 7</small>

Find the vectors from the origin to the points of trisection of the vector $\overrightarrow{P_1P_2}$ joining $P_1(-4,3)$ and $P_2(5,-12)$.

**Solution**

$
\overrightarrow{P_1P_2}=(9,-15).
$

The first trisection point is

$
\begin{aligned}
P_1+\frac13\overrightarrow{P_1P_2}&=(-4,3)+(3,-5)\\
&=(-1,-2).
\end{aligned}
$

The second is

$
\begin{aligned}
P_1+\frac23\overrightarrow{P_1P_2}&=(-4,3)+(6,-10)\\
&=(2,-7).
\end{aligned}
$

Hence the position vectors are

$
\boxed{-\hat i-2\hat j\quad\text{and}\quad2\hat i-7\hat j}.
$

### Q12 — Intersection of the medians

<small>Elements · Exercise 12(a), Question 8</small>

Find the vector from the origin to the intersection of the medians of the triangle whose vertices are $A(5,2,1)$, $B(-4,7,0)$ and $C(5,-3,5)$.

**Solution**

The median intersection is the centroid:

$
\begin{aligned}
G&=\left(\frac{5-4+5}{3},\frac{2+7-3}{3},\frac{1+0+5}{3}\right)\\
&=(2,2,2).
\end{aligned}
$

Therefore,

$
\boxed{\overrightarrow{OG}=2\hat i+2\hat j+2\hat k}.
$

### Q13 — Position vectors of a regular octagon

<small>Elements · Exercise 12(a), Question 9</small>

Prove that the sum of all the vectors drawn from the centre of a regular octagon to its vertices is the null vector.

**Solution**

Opposite vertices occur in four pairs. The position vectors in each opposite pair have equal magnitude and opposite directions:

$
\begin{aligned}
\vec r_1+\vec r_5&=\vec0,&\vec r_2+\vec r_6&=\vec0,\\
\vec r_3+\vec r_7&=\vec0,&\vec r_4+\vec r_8&=\vec0.
\end{aligned}
$

Adding the four equations,

$
\boxed{\vec r_1+\vec r_2+\cdots+\vec r_8=\vec0}.
$

### Q14 — Sum of vectors along a closed polygon

<small>Elements · Exercise 12(a), Question 10</small>

Prove that the sum of the vectors represented by the sides of a closed polygon taken in order is a zero vector.

**Solution**

For a closed polygon $A_1A_2\ldots A_nA_1$,

$
\begin{aligned}
&\overrightarrow{A_1A_2}+\overrightarrow{A_2A_3}
+\cdots+\overrightarrow{A_nA_1}&=(\vec a_2-\vec a_1)+(\vec a_3-\vec a_2)+\cdots
+(\vec a_1-\vec a_n).
\end{aligned}
$

All intermediate position vectors cancel:

$
\boxed{\overrightarrow{A_1A_2}+\cdots+\overrightarrow{A_nA_1}=\vec0}.
$

### Q15 — Triangle inequality for vectors

<small>Elements · Exercise 12(a), Question 11(a)(i)</small>

Prove that $|\vec a+\vec b|\le|\vec a|+|\vec b|$. State when the equality will hold.

**Solution**

$
\begin{aligned}
|\vec a+\vec b|^2&=|\vec a|^2+|\vec b|^2+2\vec a\cdot\vec b\\
&\le|\vec a|^2+|\vec b|^2+2|\vec a||\vec b|\\
&=(|\vec a|+|\vec b|)^2.
\end{aligned}
$

Both sides are non-negative, so taking square roots gives

$
\boxed{|\vec a+\vec b|\le|\vec a|+|\vec b|}.
$

Equality holds when the vectors point in the same direction, including the case that either vector is zero.

### Q16 — Reverse triangle inequality for vectors

<small>Elements · Exercise 12(a), Question 11(a)(ii)</small>

Prove that $|\vec a-\vec b|\ge|\vec a|-|\vec b|$.

**Solution**

By the triangle inequality,

$\begin{aligned}
|\vec a|&=|(\vec a-\vec b)+\vec b|\\
&\le|\vec a-\vec b|+|\vec b|.
\end{aligned}$

Rearranging,

$\boxed{|\vec a-\vec b|\ge|\vec a|-|\vec b|}$.

### Q17 — Geometrical significance of equal magnitudes

<small>Elements · Exercise 12(a), Question 11(b)</small>

What is the geometrical significance of the relation $|\vec a+\vec b|=|\vec a-\vec b|$?

**Solution**

Square both sides:

$
\begin{aligned}
|\vec a|^2+|\vec b|^2+2\vec a\cdot\vec b&=|\vec a|^2+|\vec b|^2-2\vec a\cdot\vec b,\\
4\vec a\cdot\vec b&=0.
\end{aligned}
$

Thus $\vec a\cdot\vec b=0$, so the vectors are perpendicular (or one is zero).

$
\boxed{\vec a\perp\vec b\quad\text{for non-zero }\vec a,\vec b}.
$

### Q18 — Magnitude and components of a joining vector

<small>Elements · Exercise 12(a), Question 12(iii)</small>

Find the magnitude of the vector $\overrightarrow{PQ}$, its scalar components and the component vectors along the coordinate axes, if P and Q have the coordinates:

(iii) $P(1,4,-3)$, $Q(2,-2,-1)$.

**Solution**

$
\overrightarrow{PQ}=Q-P=(1,-6,2).
$

The scalar components are $1,-6,2$, and the component vectors are $\hat i,-6\hat j,2\hat k$.

$
\boxed{|\overrightarrow{PQ}|=\sqrt{1+36+4}=\sqrt{41}}.
$

### Q19 — Vector, magnitude and direction cosines

<small>Elements · Exercise 12(a), Question 13(i)</small>

In each of the following find the vector $\overrightarrow{PQ}$, its magnitude and direction cosines, if P and Q have co-ordinates:

(i) $P(2,-1,-1)$, $Q(-1,-3,2)$.

**Solution**

$
\begin{aligned}
\overrightarrow{PQ}&=(-3,-2,3),\\
|\overrightarrow{PQ}|&=\sqrt{9+4+9}=\sqrt{22}.
\end{aligned}
$

Therefore,

$
\boxed{(l,m,n)=\left(-\frac3{\sqrt{22}},-\frac2{\sqrt{22}},\frac3{\sqrt{22}}\right)}.
$

### Q20 — Magnitude and direction of a vector combination

<small>Elements · Exercise 12(a), Question 14</small>

If $\vec a=(2,-2,1)$, $\vec b=(2,3,6)$ and $\vec c=(-1,0,2)$, find the magnitude and direction of $\vec a-\vec b+2\vec c$.

**Solution**

$
\begin{aligned}
\vec a-\vec b+2\vec c&=(2,-2,1)-(2,3,6)+2(-1,0,2)\\
&=(-2,-5,-1).
\end{aligned}
$

$
|\vec a-\vec b+2\vec c|=\sqrt{4+25+1}=\sqrt{30}.
$

Thus,

$
\boxed{(l,m,n)=\left(-\frac2{\sqrt{30}},-\frac5{\sqrt{30}},-\frac1{\sqrt{30}}\right)}.
$

### Q21 — Unit vector in a specified direction

<small>Elements · Exercise 12(a), Question 15(iii)</small>

Determine the unit vector having the direction of the given vector in each of the following problems:

(iii) $3\hat i+6\hat j-\hat k$.

**Solution**

$
|3\hat i+6\hat j-\hat k|=\sqrt{9+36+1}=\sqrt{46}.
$

Hence,

$
\boxed{\hat u=\frac{3\hat i+6\hat j-\hat k}{\sqrt{46}}}.
$

### Q22 — Unit vector parallel to a sum

<small>Elements · Exercise 12(a), Question 17</small>

Find the unit vector parallel to the sum of the vectors $\vec a=2\hat i+4\hat j-5\hat k$ and $\vec b=\hat i+2\hat j+3\hat k$. Also find its direction cosines.

**Solution**

$
\begin{aligned}
\vec a+\vec b&=3\hat i+6\hat j-2\hat k,\\
|\vec a+\vec b|&=\sqrt{9+36+4}=7.
\end{aligned}
$

Therefore,

$
\boxed{\begin{gathered}
\hat u=\frac{3\hat i+6\hat j-2\hat k}{7},\\
(l,m,n)=\left(\frac37,\frac67,-\frac27\right)
\end{gathered}}
$

### Q23 — Difference of two unit vectors

<small>Elements · Exercise 12(a), Question 18</small>

If the sum of two unit vectors is a unit vector, show that the magnitude of their difference is $\sqrt3$.

**Solution**

Let $|\vec a|=|\vec b|=|\vec a+\vec b|=1$.

$\begin{aligned}
|\vec a+\vec b|^2&=|\vec a|^2+|\vec b|^2+2\vec a\cdot\vec b,\\
1&=1+1+2\vec a\cdot\vec b.
\end{aligned}$

Thus $\vec a\cdot\vec b=-\frac12$. Therefore,

$\begin{aligned}
|\vec a-\vec b|^2&=|\vec a|^2+|\vec b|^2-2\vec a\cdot\vec b\\
&=1+1+1=3.
\end{aligned}$

$\boxed{|\vec a-\vec b|=\sqrt3}$.

### Q24 — Parallel line segments from position vectors

<small>Elements · Exercise 12(a), Question 19</small>

The position vectors of the points A, B, C and D are $4\hat i+3\hat j-\hat k$, $5\hat i+2\hat j+2\hat k$, $2\hat i-2\hat j-3\hat k$ and $4\hat i-4\hat j+3\hat k$ respectively. Show that AB and CD are parallel.

**Solution**

$
\begin{aligned}
\overrightarrow{AB}&=(5-4,2-3,2+1)=(1,-1,3),\\
\overrightarrow{CD}&=(4-2,-4+2,3+3)=(2,-2,6).
\end{aligned}
$

Since $\overrightarrow{CD}=2\overrightarrow{AB}$,

$
\boxed{AB\parallel CD}.
$


## Scalar product and projections

### Q25 — Scalar product and angle between two vectors

<small>Elements · Exercise 12(b), Question 2(i)</small>

Find the scalar product of the following pairs of vectors and the angle between them:

(i) $3\hat i-4\hat j$ and $-2\hat i+\hat j$.

**Solution**

$
\vec a\cdot\vec b=3(-2)+(-4)(1)=-10.
$

$
|\vec a|=5,\qquad |\vec b|=\sqrt5.
$

$
\cos\theta=\frac{-10}{5\sqrt5}=-\frac2{\sqrt5}.
$

Therefore,

$
\begin{gathered}
\boxed{\vec a\cdot\vec b=-10,\qquad\\
\theta=\cos^{-1}\left(-\frac2{\sqrt5}\right)}.
\end{gathered}
$

### Q26 — Angle formed by three points

<small>Elements · Exercise 12(b), Question 3</small>

If A, B, C are the points $(1,0,2)$, $(0,3,1)$ and $(5,2,0)$ respectively, find $m\angle ABC$.

**Solution**

$
\begin{gathered}
\overrightarrow{BA}=A-B=(1,-3,1),\qquad\\
\overrightarrow{BC}=C-B=(5,-1,-1).
\end{gathered}
$

$
\overrightarrow{BA}\cdot\overrightarrow{BC}=5+3-1=7.
$

$
\begin{gathered}
|\overrightarrow{BA}|=\sqrt{11},\qquad\\
|\overrightarrow{BC}|=\sqrt{27}=3\sqrt3.
\end{gathered}
$

Hence,

$
\boxed{\angle ABC=\cos^{-1}\left(\frac7{3\sqrt{33}}\right)}.
$

### Q27 — Perpendicularity and a parameter

<small>Elements · Exercise 12(b), Question 4(i)</small>

Find the value of $\lambda$ so that the vectors $\vec a$ and $\vec b$ are perpendicular to each other:

(i) $\vec a=3\hat i+4\hat j$, $\vec b=-5\hat i+\lambda\hat j$.

**Solution**

$
\begin{aligned}
\vec a\cdot\vec b&=0,\\
3(-5)+4\lambda&=0,\\
4\lambda&=15.
\end{aligned}
$

Thus,

$
\boxed{\lambda=\frac{15}{4}}.
$

### Q28 — Scalar and vector projections

<small>Elements · Exercise 12(b), Question 5(ii)</small>

Find the scalar and vector projections of $\vec a$ on $\vec b$:

(ii) $\vec a=\hat i+\hat j$, $\vec b=\hat j+\hat k$.

**Solution**

$
\vec a\cdot\vec b=1,\qquad |\vec b|=\sqrt2,\qquad |\vec b|^2=2.
$

Scalar projection:

$
\boxed{\operatorname{comp}_{\vec b}\vec a=\frac1{\sqrt2}}.
$

Vector projection:

$
\boxed{\operatorname{proj}_{\vec b}\vec a=\frac12(\hat j+\hat k)}.
$

### Q29 — Work done by a constant force

<small>Elements · Exercise 12(b), Question 6(i)</small>

In each of the problems given below, find the work done by a force $\overrightarrow F$ acting on a particle, such that the particle is displaced from a point A to a point B:

(i) $\overrightarrow F=4\hat i+2\hat j+3\hat k$, $A(1,2,0)$, $B(2,-1,3)$.

**Solution**

$
\overrightarrow{AB}=(1,-3,3).
$

Work is the scalar product of force and displacement:

$
\begin{aligned}
W&=\vec F\cdot\overrightarrow{AB}\\
&=4(1)+2(-3)+3(3)\\
&=4-6+9.
\end{aligned}
$

Therefore,

$
\boxed{W=7\text{ units of work}}.
$


## Vector product and area

### Q30 — Area of a parallelogram

<small>Elements · Exercise 12(c), Question 4(ii)</small>

Determine the area of parallelogram whose adjacent sides are the vectors:

(ii) $\hat i+\hat j$, $-\hat i+2\hat j$.

**Solution**

$
\begin{aligned}
\vec a\times\vec b&=\begin{vmatrix}
\hat i&\hat j&\hat k\\
1&1&0\\
-1&2&0
\end{vmatrix}&=(1\cdot2-1\cdot(-1))\hat k\\
&=3\hat k.
\end{aligned}
$

The parallelogram area is the magnitude of the cross product:

$
\boxed{A=|\vec a\times\vec b|=3}.
$

---

**Textbook exercise coverage:** Exercises 12(a), 12(b) and 12(c). Exercise 12(d) is linked in [Resources](/topics/maths/vector-algebra/resources/) as an Elements extension, not included in this CHSE-core board bank.

