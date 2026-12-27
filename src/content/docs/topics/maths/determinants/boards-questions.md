---
title: "Determinants — Boards Questions"
description: "Exactly 30 worked CHSE written-response questions, arranged by suggested 2-, 3- and 5-mark depth."
topic: maths
sidebar:
  label: "Boards Questions"
  order: 6
---

# Determinants — Boards Questions

**30 distinct written-response questions exactly.** The mark sections describe suggested answer depth, not verified marks from a particular annual CHSE paper. Every question is within the CHSE determinant scope. Textbook/workbook practice is not labelled as an annual Board PYQ.

## Quick navigation

[2 Marks](#2-marks) · [3 Marks](#3-marks) · [5 Marks](#5-marks)

## 2 Marks

### 1 - Define the minor of an element

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Short Type Q1 · Practice, not a PYQ**

**Question.** Define the minor of an element $a_{ij}$ in a determinant.

**Answer.** The minor $M_{ij}$ of $a_{ij}$ is the determinant obtained by deleting the $i$-th row and the $j$-th column containing that element. The remaining entries form a determinant of order one less.

### 2 - Define the cofactor of an element

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Short Type Q2 · Practice, not a PYQ**

**Question.** Define the cofactor of an element $a_{ij}$.

**Answer.** The cofactor is the signed minor:

$
\boxed{C_{ij}=(-1)^{i+j}M_{ij}}
$

The sign depends on the position of the element.

### 3 - Find a minor in a third-order determinant

**Adapted from the Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q1–Q2**

**Question.** Find the minor $M_{23}$ of the element in row 2, column 3 of

$
A=\begin{bmatrix}1&2&3\\4&5&6\\7&8&9\end{bmatrix}.
$

**Solution.** Delete row 2 and column 3:

$
M_{23}=\begin{vmatrix}1&2\\7&8\end{vmatrix}
=1(8)-2(7)=8-14.
$

$
\boxed{M_{23}=-6}
$

### 4 - Find the corresponding cofactor

**Adapted from the Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q1–Q2**

**Question.** For the determinant in Question 3, find the cofactor $C_{23}$.

**Solution.** From Question 3, $M_{23}=-6$. Since $(-1)^{2+3}=-1$,

$
C_{23}=(-1)^5M_{23}=-(-6).
$

$
\boxed{C_{23}=6}
$

### 5 - Evaluate a determinant of order two

**Elements of Mathematics, Class XII (2017) · Chapter 5, Exercise 5(a), Q1(i) · Practice, not a PYQ**

**Question.** Evaluate

$
\begin{vmatrix}1&1\\2&3\end{vmatrix}.
$

**Solution.**

$
D=1(3)-1(2)=3-2.
$

$
\boxed{D=1}
$

### 6 - State the determinant test for collinearity

**Elements of Mathematics, Class XII (2017) · Chapter 5, Exercise 5(a), Q13 · Practice, not a PYQ**

**Question.** State the determinant condition for three points $(x_1,y_1)$, $(x_2,y_2)$ and $(x_3,y_3)$ to be collinear.

**Answer.** The three points are collinear exactly when the signed-area determinant is zero:

$
\boxed{
\begin{vmatrix}
x_1&y_1&1\\
x_2&y_2&1\\
x_3&y_3&1
\end{vmatrix}=0
}
$

### 7 - State the effect of scaling a determinant

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, MCQ 18–19 / worked scaling rule · Practice, not a PYQ**

**Question.** If every entry of a third-order determinant is multiplied by $k$, by what factor is its value multiplied?

**Answer.** Each of the three rows contributes one factor $k$. Therefore the determinant is multiplied by $k^3$:

$
\boxed{|kA|=k^3|A|\quad (A\text{ of order }3)}
$

### 8 - Identify a singular matrix

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, determinant and inverse section · Practice, not a PYQ**

**Question.** A square matrix $A$ has $|A|=0$. State whether $A$ is singular or non-singular, and whether its inverse exists.

**Answer.** It is **singular**. Its inverse does not exist because an inverse requires a non-zero determinant.

### 9 - Evaluate a determinant with proportional rows

**Adapted from the Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q4**

**Question.** Evaluate

$
D=\begin{vmatrix}1&2&3\\2&4&6\\3&8&9\end{vmatrix}.
$

**Solution.** The second row is twice the first row. Two proportional rows make a determinant zero.

$
\boxed{D=0}
$

### 10 - State when the inverse method gives a unique solution

**Elements of Mathematics, Class XII (2017) · Chapter 5, Section 5.8, consistency of linear systems · Practice, not a PYQ**

**Question.** For a square coefficient matrix $A$, state the condition under which $AX=B$ has a unique solution by the inverse method.

**Answer.** The condition is $|A|\ne0$. Then $A^{-1}$ exists and

$
\boxed{X=A^{-1}B}
$

is the unique solution.

## 3 Marks

### 1 - Evaluate a determinant with equal rows

**Elements of Mathematics, Class XII (2017) · Chapter 5, Exercise 5(a), Q1(xv) · Practice, not a PYQ**

**Question.** Evaluate

$
D=\begin{vmatrix}1&1&1\\2&2&2\\3&3&3\end{vmatrix}.
$

**Solution.** The second and third rows are scalar multiples of the first row. Hence the rows are linearly dependent and the determinant is zero.

$
\boxed{D=0}
$

### 2 - Evaluate a determinant by cofactor expansion

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q8 · Practice, not a PYQ**

**Question.** Evaluate

$
D=\begin{vmatrix}
224&777&32\\
735&888&105\\
812&999&116
\end{vmatrix}.
$

**Solution.** Expanding along the first row,

$
\begin{aligned}
D={}&224(888\cdot116-105\cdot999)\\
&-777(735\cdot116-105\cdot812)\\
&+32(735\cdot999-888\cdot812).
\end{aligned}
$

The three bracketed differences are $-17{,}973$, $-17{,}220$ and $-7{,}521$, respectively. Thus

$
D=224(-17{,}973)-777(-17{,}220)+32(-7{,}521)=0.
$

$
\boxed{D=0}
$

### 3 - Write the area formula using a determinant

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q3 · Practice, not a PYQ**

**Question.** Write the formula for the area of a triangle whose vertices are $(x_1,y_1)$, $(x_2,y_2)$ and $(x_3,y_3)$.

**Answer.** The signed determinant gives twice the signed area. Taking the absolute value gives the non-negative geometric area:

$
\boxed{
\Delta=
\frac12\left|
\begin{vmatrix}
x_1&y_1&1\\
x_2&y_2&1\\
x_3&y_3&1
\end{vmatrix}
\right|
}
$

### 4 - Test three points for collinearity

**Elements of Mathematics, Class XII (2017) · Chapter 5, Exercise 5(a), Q13 · Practice, not a PYQ**

**Question.** Show that $(1,2)$, $(3,6)$ and $(5,10)$ are collinear.

**Solution.** Use the determinant condition:

$
\begin{aligned}
D&=\begin{vmatrix}1&2&1\\3&6&1\\5&10&1\end{vmatrix}\\
&=1(6-10)-2(3-5)+1(30-30)\\
&=-4+4+0=0.
\end{aligned}
$

Since $D=0$, the three points are collinear.

### 5 - Solve a pair of determinant equations

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q7 · Practice, not a PYQ**

**Question.** Solve

$
\begin{vmatrix}x&y\\1&1\end{vmatrix}=2,
\qquad
\begin{vmatrix}x&3\\y&2\end{vmatrix}=1.
$

**Solution.** Evaluate the determinants:

$
x-y=2,\qquad 2x-3y=1.
$

From the first equation, $x=y+2$. Substitute into the second:

$
2(y+2)-3y=1
\Rightarrow -y=-3
\Rightarrow y=3.
$

Hence $x=3+2=5$.

$
\boxed{(x,y)=(5,3)}
$

### 6 - Show that a factor divides a determinant

**Elements of Mathematics, Class XII (2017) · Chapter 5, Exercise 5(a), Q7 · Practice, not a PYQ**

**Question.** Show that $(a+1)$ is a factor of

$
D=\begin{vmatrix}
a+1&2&3\\
1&a+1&3\\
3&-6&a+1
\end{vmatrix}.
$

**Solution.** Expanding along the first row,

$
\begin{aligned}
D
={}&(a+1)\big((a+1)^2+18\big)\\
&-2\big((a+1)+9\big)
+3\big(-6-3(a+1)\big).
\end{aligned}
$

Simplifying,

$
D=a^3+3a^2+10a+8
=(a+1)(a^2+2a+8).
$

Therefore $(a+1)$ is a factor.

### 7 - Solve a determinant equation with a diagonal row

**Elements of Mathematics, Class XII (2017) · Chapter 5, determinant exercises · Practice, not a PYQ**

**Question.** Solve

$
\begin{vmatrix}
x+a&0&0\\
a&x+b&0\\
a&0&x+c
\end{vmatrix}=0.
$

**Solution.** The determinant is triangular, so it is the product of its diagonal entries:

$
(x+a)(x+b)(x+c)=0.
$

Therefore

$
\boxed{x=-a,\;-b,\;-c}
$

(with repeated roots possible when parameter values coincide).

### 8 - Use a row relation to evaluate a determinant

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q5 · Practice, not a PYQ**

**Question.** Evaluate

$
D=\begin{vmatrix}
1&2&3\\
4&5&9\\
2&1&3
\end{vmatrix}.
$

**Solution.** Here the second column plus the third column is not a fixed multiple of the first, so expand directly:

$
\begin{aligned}
D&=1(15-9)-2(12-18)+3(4-10)\\
&=6+12-18.
\end{aligned}
$

$
\boxed{D=0}
$

### 9 - Solve a determinant equation in one variable

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group B, determinant-equation practice · Practice, not a PYQ**

**Question.** Solve

$
\begin{vmatrix}
1+x&1&1\\
1&1+x&1\\
1&1&1+x
\end{vmatrix}=0.
$

**Solution.** Subtract row 1 from rows 2 and 3:

$
D=\begin{vmatrix}
1+x&1&1\\
-x&x&0\\
-x&0&x
\end{vmatrix}
=x^2\begin{vmatrix}
1+x&1&1\\
-1&1&0\\
-1&0&1
\end{vmatrix}.
$

The remaining determinant is $x+3$. Hence

$
x^2(x+3)=0
\Rightarrow
\boxed{x=0\text{ or }x=-3}.
$

### 10 - Obtain the collinearity condition from area

**Elements of Mathematics, Class XII (2017) · Chapter 5, Section 5.7 · Practice, not a PYQ**

**Question.** Explain why the determinant condition for three collinear points is zero.

**Solution.** The area of a triangle with vertices $(x_1,y_1)$, $(x_2,y_2)$ and $(x_3,y_3)$ is

$
\Delta=\frac12\left|
\begin{vmatrix}
x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1
\end{vmatrix}
\right|.
$

Three points are collinear exactly when they form a degenerate triangle of area zero. Therefore

$
\boxed{
\begin{vmatrix}
x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1
\end{vmatrix}=0
}
$

## 5 Marks

### 1 - Find the parameter for which a system has no solution

**Elements of Mathematics, Class XII (2017) · Chapter 5, determinant exercises, Q21 · Practice, not a PYQ**

**Question.** Find the value of $\lambda$ for which

$
\begin{cases}
x+y+z=6,\\
4x+\lambda y-\lambda z=0,\\
3x+2y-4z=-5
\end{cases}
$

does not possess a solution.

**Solution.** The coefficient determinant is

$
D=\begin{vmatrix}
1&1&1\\
4&\lambda&-\lambda\\
3&2&-4
\end{vmatrix}
=24-8\lambda=8(3-\lambda).
$

For inconsistency, the coefficient rows must be dependent, so $D=0$ and $\lambda=3$.

At $\lambda=3$, the second coefficient row is the sum of the first and third coefficient rows:

$
(4,3,-3)=(1,1,1)+(3,2,-4).
$

But the corresponding right-hand sides do not obey the same relation:

$
0\ne6+(-5)=1.
$

Subtracting the first and third equations from the second therefore gives a contradiction. Hence the system is inconsistent precisely when

$
\boxed{\lambda=3}.
$

### 2 - Find the product of a matrix and its adjoint

**Elements of Mathematics, Class XII (2017) · Chapter 5, determinant exercises, Q22 · Practice, not a PYQ**

**Question.** If $A$ is a $3\times3$ matrix and $|A|=2$, find $A\,\operatorname{adj}(A)$.

**Solution.** For every square matrix,

$
A\operatorname{adj}(A)=|A|I.
$

Here $|A|=2$ and the identity matrix has order three. Thus

$
\boxed{
A\operatorname{adj}(A)
=2I_3
=\begin{bmatrix}2&0&0\\0&2&0\\0&0&2\end{bmatrix}
}
$

### 3 - Find the inverse of a second-order matrix

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, adjoint/inverse exercises · Practice, not a PYQ**

**Question.** Find the inverse of

$
A=\begin{bmatrix}2&1\\5&3\end{bmatrix}.
$

**Solution.** First calculate the determinant:

$
|A|=2(3)-1(5)=1\ne0.
$

The cofactor matrix is

$
C=\begin{bmatrix}3&-5\\-1&2\end{bmatrix},
$

so the adjoint is

$
\operatorname{adj}(A)=C^T
=\begin{bmatrix}3&-1\\-5&2\end{bmatrix}.
$

Therefore

$
A^{-1}=\frac{1}{|A|}\operatorname{adj}(A)
=\boxed{\begin{bmatrix}3&-1\\-5&2\end{bmatrix}}.
$

### 4 - Solve two simultaneous equations by the inverse method

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, inverse-matrix method · Practice, not a PYQ**

**Question.** Solve $2x+y=5$ and $x+2y=4$ using the inverse of the coefficient matrix.

**Solution.** Write $AX=B$, where

$
A=\begin{bmatrix}2&1\\1&2\end{bmatrix},
\quad X=\begin{bmatrix}x\\y\end{bmatrix},
\quad B=\begin{bmatrix}5\\4\end{bmatrix}.
$

The determinant and inverse are

$
|A|=4-1=3,
\qquad
A^{-1}=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}.
$

Hence

$
\begin{aligned}
X&=A^{-1}B\\
&=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}
\begin{bmatrix}5\\4\end{bmatrix}
=\frac13\begin{bmatrix}6\\3\end{bmatrix}
=\begin{bmatrix}2\\1\end{bmatrix}.
\end{aligned}
$

$
\boxed{x=2,\quad y=1}
$

### 5 - Solve three simultaneous equations by the inverse method

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, inverse-matrix method · Practice, not a PYQ**

**Question.** Solve

$
\begin{cases}
x+y+z=6,\\
2x-y+z=3,\\
x+2y-z=2
\end{cases}
$

using the inverse matrix.

**Solution.** Write $AX=B$:

$
A=\begin{bmatrix}1&1&1\\2&-1&1\\1&2&-1\end{bmatrix},
\quad B=\begin{bmatrix}6\\3\\2\end{bmatrix}.
$

The determinant is $|A|=7\ne0$. The cofactor matrix and adjoint are

$
C=\begin{bmatrix}
-1&3&5\\
3&-2&-1\\
2&1&-3
\end{bmatrix},
\qquad
\operatorname{adj}(A)=
\begin{bmatrix}
-1&3&2\\
3&-2&1\\
5&-1&-3
\end{bmatrix}.
$

Therefore

$
\begin{aligned}
X&=A^{-1}B=\frac17\operatorname{adj}(A)B\\
&=\frac17
\begin{bmatrix}
-1&3&2\\3&-2&1\\5&-1&-3
\end{bmatrix}
\begin{bmatrix}6\\3\\2\end{bmatrix}\\
&=\frac17\begin{bmatrix}7\\14\\21\end{bmatrix}
=\begin{bmatrix}1\\2\\3\end{bmatrix}.
\end{aligned}
$

Thus $\boxed{x=1,\ y=2,\ z=3}$. Substitution verifies all three equations.

### 6 - Determine the adjoint of a second-order matrix

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, cofactor and adjoint section · Practice, not a PYQ**

**Question.** Find the cofactor matrix and adjoint of

$
A=\begin{bmatrix}1&2\\3&4\end{bmatrix}.
$

**Solution.** The four cofactors are

$
C_{11}=4,\quad C_{12}=-3,\quad
C_{21}=-2,\quad C_{22}=1.
$

Therefore

$
C=\begin{bmatrix}4&-3\\-2&1\end{bmatrix}
$

and the adjoint is its transpose:

$
\boxed{
\operatorname{adj}(A)=
\begin{bmatrix}4&-2\\-3&1\end{bmatrix}
}
$

### 7 - Distinguish an inconsistent system from a dependent system

**Elements of Mathematics, Class XII (2017) · Chapter 5, Section 5.8 · Practice, not a PYQ**

**Question.** Explain the difference between an inconsistent system and a consistent dependent system, using one example of each.

**Solution.** An inconsistent system has no solution. For example,

$
x+y=2,\qquad 2x+2y=5.
$

The left-hand side of the second equation is twice the first, but its right-hand side is not. Subtraction gives $0=1$, so no solution exists.

A consistent dependent system has infinitely many solutions. For example,

$
x+y=2,\qquad 2x+2y=4.
$

The second equation is exactly twice the first, so both represent the same line and every point on that line is a solution.

### 8 - Evaluate a triangle area from coordinates

**Elements of Mathematics, Class XII (2017) · Chapter 5, Section 5.7 · Practice, not a PYQ**

**Question.** Find the area of the triangle with vertices $(1,1)$, $(4,1)$ and $(2,5)$.

**Solution.** Use the coordinate determinant:

$
\begin{aligned}
\Delta
&=\frac12\left|
\begin{vmatrix}1&1&1\\4&1&1\\2&5&1\end{vmatrix}
\right|\\
&=\frac12|1(1-5)-1(4-2)+1(20-2)|\\
&=\frac12|-4-2+18|\\
&=\frac12(12).
\end{aligned}
$

$
\boxed{\Delta=6\text{ square units}}
$

### 9 - Verify the adjoint identity for a matrix

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, adjoint identity and inverse section · Practice, not a PYQ**

**Question.** For $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$, verify that $A\operatorname{adj}(A)=|A|I_2$.

**Solution.** From Question 6,

$
\operatorname{adj}(A)=\begin{bmatrix}4&-2\\-3&1\end{bmatrix}.
$

Also $|A|=4-6=-2$. Now multiply:

$
\begin{aligned}
A\operatorname{adj}(A)
&=\begin{bmatrix}1&2\\3&4\end{bmatrix}
\begin{bmatrix}4&-2\\-3&1\end{bmatrix}\\
&=\begin{bmatrix}4-6&-2+2\\12-12&-6+4\end{bmatrix}\\
&=\begin{bmatrix}-2&0\\0&-2\end{bmatrix}
=-2I_2.
\end{aligned}
$

Thus $A\operatorname{adj}(A)=|A|I_2$ is verified.

### 10 - Solve a system and verify its unique solution

**Elements of Mathematics, Class XII (2017) · Chapter 5, Sections 5.8–5.9 · Practice, not a PYQ**

**Question.** Solve $x+y+z=6$, $2x-y+z=3$ and $x+2y-z=2$, and explain why the solution is unique.

**Solution.** The coefficient matrix is

$
A=\begin{bmatrix}1&1&1\\2&-1&1\\1&2&-1\end{bmatrix}.
$

Its determinant is $|A|=7\ne0$, so $A$ is invertible and the solution is unique. Using the inverse method,

$
X=A^{-1}B
=\begin{bmatrix}1\\2\\3\end{bmatrix}.
$

Check in the original equations:

$
1+2+3=6,\quad
2(1)-2+3=3,\quad
1+2(2)-3=2.
$

All equations are satisfied. Therefore $\boxed{(x,y,z)=(1,2,3)}$ is the unique solution.

## Source-count audit

| Source tier | Selected questions |
|---|---:|
| Elements of Mathematics, Class XII (2017), determinant chapter | 7 |
| Government of Odisha Class XII Mathematics Workbook (2022), Chapter 5 | 23 |
| Verified annual CHSE Board-paper PYQs located in the reviewed public source set | 0 |
| **Total** | **30** |

Workbook items are explicitly practice material, not annual CHSE PYQs. Suggested 2/3/5-mark placement is an answer-depth guide; it is not a claim about official paper marks.
