---
title: "Determinants — Derivations"
description: "Step-by-step proofs of cofactor expansion, the adjugate identity, determinant row operations and the triangle-area formula."
topic: maths
sidebar:
  label: "Derivations"
  order: 7
---

# Determinants — Derivations

These proofs support the chapter's standard results. Every sign and row/column operation is shown so the result can be reproduced in a written answer.

## 1. Cofactor expansion of a third-order determinant

Start with

$
\begin{aligned}
D=
\begin{vmatrix}
a&b&c\\
d&e&f\\
g&h&i
\end{vmatrix}.
\end{aligned}
$

Using the permutation definition of the determinant,

$
D=aei+bfg+cdh-ceg-bdi-afh.
$

Group the terms by the first-row entries:

$
\begin{aligned}
D
&=a(ei-fh)-b(di-fg)+c(dh-eg)\\
&=a\begin{vmatrix}e&f\\h&i\end{vmatrix}
-b\begin{vmatrix}d&f\\g&i\end{vmatrix}
+c\begin{vmatrix}d&e\\g&h\end{vmatrix}.
\end{aligned}
$

The signs are $+,-,+$, matching the first row of the cofactor checkerboard. Therefore

$
\boxed{D=aC_{11}+bC_{12}+cC_{13}}.
$

The same grouping along any chosen row or column yields the corresponding Laplace cofactor expansion.

## 2. Why the cofactor signs alternate

Deleting row $i$ and column $j$ gives the minor $M_{ij}$. In the permutation definition, moving the selected element $a_{ij}$ into the first row and first column requires $(i-1)+(j-1)$ transpositions. Each transposition reverses the sign of a determinant term. Therefore the sign attached to that minor is

$
(-1)^{(i-1)+(j-1)}=(-1)^{i+j}.
$

Thus the cofactor is

$
\boxed{C_{ij}=(-1)^{i+j}M_{ij}}.
$

For an order-three determinant this produces

$
\begin{aligned}
\boxed{
\begin{bmatrix}
+&-&+\\
-&+&-\\
+&-&+
\end{bmatrix}
}.
\end{aligned}
$

## 3. Derivation of the adjugate identity

Let $A=[a_{ij}]$ be a square matrix of order $n$ and let $C_{ij}$ be its cofactors. The adjugate is the transpose of its cofactor matrix, so

$
(\operatorname{adj}A)_{kj}=C_{jk}.
$

Consider the $(i,j)$ entry of $A\operatorname{adj}(A)$:

$
\begin{aligned}
(A\operatorname{adj}A)_{ij}
&=\sum_{k=1}^{n}a_{ik}C_{jk}.
\end{aligned}
$

**Case 1: $i=j$.** This is the cofactor expansion of $|A|$ along row $i$:

$
\sum_{k=1}^{n}a_{ik}C_{ik}=|A|.
$

**Case 2: $i\ne j$.** Replace row $j$ of $A$ by row $i$. The resulting determinant is zero because two rows are equal. Expanding this zero determinant along its replaced row gives

$
\sum_{k=1}^{n}a_{ik}C_{jk}=0.
$

Hence diagonal entries of the product are $|A|$, and off-diagonal entries are zero:

$
\boxed{A\operatorname{adj}(A)=|A|I}.
$

Similarly, expansion using columns gives

$
\boxed{\operatorname{adj}(A)A=|A|I}.
$

If $|A|\ne0$, divide by the determinant to obtain

$
\boxed{A^{-1}=\frac{\operatorname{adj}(A)}{|A|}}.
$

If $|A|=0$, the displayed identity does not produce an inverse; the matrix is singular.

## 4. Why adding a multiple of one row to another preserves the determinant

Let $D=\det(R_1,R_2,R_3)$ and replace $R_2$ by $R_2+kR_1$.

By linearity in the second row,

$
\begin{aligned}
D'
&=\det(R_1,R_2+kR_1,R_3)\\
&=\det(R_1,R_2,R_3)
+k\det(R_1,R_1,R_3).
\end{aligned}
$

The second determinant has two equal rows and is zero. Thus

$
\boxed{D'=D}.
$

The same argument works for any order and for columns. This explains why these row/column replacements can be used to simplify a determinant without changing its value.

## 5. Triangle area as a determinant

Let the position vectors of the three vertices be

$
A=(x_1,y_1),\quad B=(x_2,y_2),\quad C=(x_3,y_3).
$

The two side vectors issuing from $A$ are

$
\begin{aligned}
\overrightarrow{AB}=(x_2-x_1,y_2-y_1),
\quad
\overrightarrow{AC}=(x_3-x_1,y_3-y_1).
\end{aligned}
$

The magnitude of their two-dimensional determinant is the area of the parallelogram they span:

$
\begin{aligned}
P=
\left|
\begin{vmatrix}
x_2-x_1&y_2-y_1\\
x_3-x_1&y_3-y_1
\end{vmatrix}
\right|.
\end{aligned}
$

A triangle formed by the same two side vectors is half of that parallelogram, so

$
\Delta ABC=\frac12P.
$

Subtract row 1 from rows 2 and 3 in the coordinate determinant:

$
\begin{aligned}
\begin{vmatrix}
x_1&y_1&1\\
x_2&y_2&1\\
x_3&y_3&1
\end{vmatrix}
&=
\begin{vmatrix}
x_1&y_1&1\\
x_2-x_1&y_2-y_1&0\\
x_3-x_1&y_3-y_1&0
\end{vmatrix}\\
&=
\begin{vmatrix}
x_2-x_1&y_2-y_1\\
x_3-x_1&y_3-y_1
\end{vmatrix}.
\end{aligned}
$

Therefore

$
\begin{aligned}
\boxed{
\Delta ABC=
\frac12\left|
\begin{vmatrix}
x_1&y_1&1\\
x_2&y_2&1\\
x_3&y_3&1
\end{vmatrix}
\right|
}.
\end{aligned}
$

The area is zero exactly when the two side vectors are parallel, which is equivalent to the three points being collinear.

## 6. Entrance extension: determinant of an adjugate

For an invertible matrix $A$ of order $n$,

$
A\operatorname{adj}(A)=|A|I_n.
$

Take determinants of both sides:

$
|A|\,|\operatorname{adj}(A)|=|\,|A|I_n\,|=|A|^n.
$

Since $|A|\ne0$, divide by $|A|$:

$
\boxed{|\operatorname{adj}(A)|=|A|^{n-1}}.
$

For order three this becomes

$
\boxed{|\operatorname{adj}(A)|=|A|^2}.
$

The identity extends to singular matrices as a polynomial identity in the matrix entries, but the inverse-based derivation above uses the non-singular case. This result is kept in the JEE extension rather than treated as an extra CHSE syllabus item.
