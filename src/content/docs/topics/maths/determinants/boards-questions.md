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

### 3 - Find a third-order minor

**Original CHSE-style practice — not a PYQ**

**Question.** Find the minor $M_{31}$ of the element $a_{31}$ in

$
\begin{aligned}
A=\begin{bmatrix}
2&1&3\\
0&-1&4\\
1&2&5
\end{bmatrix}.
\end{aligned}
$

**Solution.** Delete row 3 and column 1:

$
\begin{aligned}
M_{31}=\begin{vmatrix}1&3\\-1&4\end{vmatrix}
&=1(4)-3(-1)=4+3.
\end{aligned}
$

$
\boxed{M_{31}=7}
$

### 4 - Find a cofactor using its sign

**Original CHSE-style practice — not a PYQ**

**Question.** Find the cofactor $C_{12}$ of the element in row 1, column 2 of

$
\begin{aligned}
A=\begin{bmatrix}
1&2&3\\
4&5&6\\
7&8&9
\end{bmatrix}.
\end{aligned}
$

**Solution.** Delete row 1 and column 2:

$
\begin{aligned}
M_{12}=\begin{vmatrix}4&6\\7&9\end{vmatrix}
&=36-42=-6.
\end{aligned}
$

Since $(-1)^{1+2}=-1$,

$
C_{12}=-M_{12}=\boxed{6}.
$
 
### 5 - Evaluate a determinant of order two

**Original CHSE-style practice — not a PYQ**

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

### 6 - State the effect of interchanging two rows

**Original CHSE-style practice — not a PYQ**

**Question.** What happens to the value of a determinant when any two rows are interchanged?

**Answer.** The determinant changes sign. If the original value is $D$, the new value is $-D$. Interchanging two columns has the same sign-changing effect.
 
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
\begin{aligned}
D=\begin{vmatrix}
224&777&32\\
735&888&105\\
812&999&116
\end{vmatrix}.
\end{aligned}
$

**Solution.** Expanding along the first row,

$
\begin{aligned}
D={}&224(888\cdot116-105\cdot999)\\
&-777(735\cdot116-105\cdot812)\\
&+32(735\cdot999-888\cdot812).
\end{aligned}
$

The three bracketed minors are

$
\begin{aligned}
888\cdot116-105\cdot999&=-1887,\\
735\cdot116-105\cdot812&=0,\\
735\cdot999-888\cdot812&=13209.
\end{aligned}
$

Therefore

$
D=224(-1887)-777(0)+32(13209)=0.
$

$
\boxed{D=0}
$

### 3 - Write the area formula using a determinant

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, Group C, Q3 · Practice, not a PYQ**

**Question.** Write the formula for the area of a triangle whose vertices are $(x_1,y_1)$, $(x_2,y_2)$ and $(x_3,y_3)$.

**Answer.** The signed determinant gives twice the signed area. Taking the absolute value gives the non-negative geometric area:

$
\begin{aligned}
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
\end{aligned}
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
\begin{aligned}
\begin{vmatrix}x&y\\1&1\end{vmatrix}=2,
\qquad
\begin{vmatrix}x&3\\y&2\end{vmatrix}=1.
\end{aligned}
$

**Solution.** Evaluate the determinants:

$
x-y=2,\qquad 2x-3y=1.
$

From the first equation, $x=y+2$. Substitute into the second:

$
\begin{aligned}
2(y+2)-3y=1
\Rightarrow -y=-3
\Rightarrow y=3.
\end{aligned}
$

Hence $x=3+2=5$.

$
\boxed{(x,y)=(5,3)}
$

### 6 - Show that a factor divides a determinant

**Elements of Mathematics, Class XII (2017) · Chapter 5, Exercise 5(a), Q7 · Practice, not a PYQ**

**Question.** Show that $(a+1)$ is a factor of

$
\begin{aligned}
D=\begin{vmatrix}
a+1&2&3\\
1&a+1&3\\
3&-6&a+1
\end{vmatrix}.
\end{aligned}
$

**Solution.** Expanding along the first row,

$
\begin{aligned}
D
&={}&(a+1)\big((a+1)^2+18\big)\\
&-2\big((a+1)+9\big)
+3\big(-6-3(a+1)\big).
\end{aligned}
$

Simplifying,

$
\begin{aligned}
D=a^3+3a^2+10a+8
&=(a+1)(a^2+2a+8).
\end{aligned}
$

Therefore $(a+1)$ is a factor.

### 7 - Solve a determinant equation with a diagonal row

**Elements of Mathematics, Class XII (2017) · Chapter 5, determinant exercises · Practice, not a PYQ**

**Question.** Solve

$
\begin{aligned}
\begin{vmatrix}
x+a&0&0\\
a&x+b&0\\
a&0&x+c
\end{vmatrix}=0.
\end{aligned}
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

### 8 - Evaluate a determinant by direct expansion

**Original CHSE-style practice — not a PYQ**

**Question.** Evaluate

$
\begin{aligned}
D=\begin{vmatrix}
1&2&3\\
4&5&9\\
2&1&3
\end{vmatrix}.
\end{aligned}
$

**Solution.** Expand along the first row:

$
\begin{aligned}
D
&=1\begin{vmatrix}5&9\\1&3\end{vmatrix}
-2\begin{vmatrix}4&9\\2&3\end{vmatrix}
+3\begin{vmatrix}4&5\\2&1\end{vmatrix}\\
&=1(15-9)-2(12-18)+3(4-10)\\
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
\begin{aligned}
\begin{vmatrix}
1+x&1&1\\
1&1+x&1\\
1&1&1+x
\end{vmatrix}=0.
\end{aligned}
$

**Solution.** Subtract row 1 from rows 2 and 3:

$
\begin{aligned}
D=\begin{vmatrix}
1+x&1&1\\
-x&x&0\\
-x&0&x
\end{vmatrix}
&=x^2\begin{vmatrix}
1+x&1&1\\
-1&1&0\\
-1&0&1
\end{vmatrix}.
\end{aligned}
$

The remaining determinant is $x+3$. Hence

$
\begin{aligned}
x^2(x+3)=0
\Rightarrow
\boxed{x=0\text{ or }x=-3}.
\end{aligned}
$

### 10 - Prove a determinant row-replacement property

**Original CHSE-style practice — not a PYQ**

**Question.** Show that replacing a row by itself plus a multiple of another row does not change the determinant.

**Solution.** Let the rows of a third-order determinant be $R_1,R_2,R_3$. Replace $R_2$ by $R_2+kR_1$. By linearity of the determinant in a row,

$
\begin{aligned}
D'
&=\det(R_1,R_2+kR_1,R_3)\\
&=\det(R_1,R_2,R_3)+k\det(R_1,R_1,R_3).
\end{aligned}
$

The second determinant is zero because it has two equal rows. Therefore

$
\boxed{D'=D}.
$

## 5 Marks

### 1 - Find the parameter for which a system has no solution

**Elements of Mathematics, Class XII (2017) · Chapter 5, determinant exercises, Q21 · Practice, not a PYQ**

**Question.** Find the value of $\lambda$ for which

$
\begin{aligned}
\begin{cases}
x+y+z=6,\\
4x+\lambda y-\lambda z=0,\\
3x+2y-4z=-5
\end{cases}
\end{aligned}
$

does not possess a solution.

**Solution.** The coefficient determinant is

$
\begin{aligned}
D=\begin{vmatrix}
1&1&1\\
4&\lambda&-\lambda\\
3&2&-4
\end{vmatrix}
&=8(3-\lambda).
\end{aligned}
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
\begin{aligned}
\boxed{
A\operatorname{adj}(A)
&=2I_3
&=\begin{bmatrix}2&0&0\\0&2&0\\0&0&2\end{bmatrix}
}
\end{aligned}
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
\begin{aligned}
\operatorname{adj}(A)=C^T
&=\begin{bmatrix}3&-1\\-5&2\end{bmatrix}.
\end{aligned}
$

Therefore

$
\begin{aligned}
\boxed{
A^{-1}=\frac{1}{|A|}\operatorname{adj}(A)
&=\begin{bmatrix}3&-1\\-5&2\end{bmatrix}
}.
\end{aligned}
$

### 4 - Solve two simultaneous equations by the inverse method

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, inverse-matrix method · Practice, not a PYQ**

**Question.** Solve $2x+y=5$ and $x+2y=4$ using the inverse of the coefficient matrix.

**Solution.** Write $AX=B$, where

$
\begin{aligned}
A=\begin{bmatrix}2&1\\1&2\end{bmatrix},
\quad X=\begin{bmatrix}x\\y\end{bmatrix},
\quad B=\begin{bmatrix}5\\4\end{bmatrix}.
\end{aligned}
$

The determinant and inverse are

$
\begin{aligned}
|A|=4-1=3,
\qquad
A^{-1}=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}.
\end{aligned}
$

Hence

$
\begin{aligned}
X&=A^{-1}B\\
&=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}
\begin{bmatrix}5\\4\end{bmatrix}
&=\frac13\begin{bmatrix}6\\3\end{bmatrix}
&=\begin{bmatrix}2\\1\end{bmatrix}.
\end{aligned}
$

$
\boxed{x=2,\quad y=1}
$

### 5 - Solve three simultaneous equations by the inverse method

**Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, inverse-matrix method · Practice, not a PYQ**

**Question.** Solve

$
\begin{aligned}
\begin{cases}
x+y+z=6,\\
2x-y+z=3,\\
x+2y-z=2
\end{cases}
\end{aligned}
$

using the inverse matrix.

**Solution.** Write $AX=B$:

$
\begin{aligned}
A=\begin{bmatrix}1&1&1\\2&-1&1\\1&2&-1\end{bmatrix},
\quad B=\begin{bmatrix}6\\3\\2\end{bmatrix}.
\end{aligned}
$

The determinant is $|A|=7\ne0$. The cofactor matrix and adjoint are

$
\begin{aligned}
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
\end{aligned}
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
&=\begin{bmatrix}1\\2\\3\end{bmatrix}.
\end{aligned}
$

Thus $\boxed{x=1,\ y=2,\ z=3}$. Substitution verifies all three equations.

### 6 - Find the adjoint of a third-order matrix

**Adapted from the Government of Odisha Class XII Mathematics Workbook (2022) · Chapter 5, cofactor/adjoint practice · Practice, not a PYQ**

**Question.** Find the cofactor matrix and adjoint of

$
\begin{aligned}
A=\begin{bmatrix}
1&0&2\\
2&1&3\\
0&1&1
\end{bmatrix}.
\end{aligned}
$

**Solution.** Calculate the nine signed minors:

$
\begin{aligned}
C=
\begin{bmatrix}
-2&-2&2\\
2&1&-1\\
-2&1&1
\end{bmatrix}.
\end{aligned}
$

The adjoint is the transpose of the cofactor matrix:

$
\begin{aligned}
\boxed{
\operatorname{adj}(A)=C^T=
\begin{bmatrix}
-2&2&-2\\
-2&1&1\\
2&-1&1
\end{bmatrix}
}.
\end{aligned}
$

As a check, $|A|=2$ and $A\operatorname{adj}(A)=2I_3$.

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

### 9 - Find the parameter for a dependent consistent system

**Original CHSE-style practice — not a PYQ**

**Question.** Find $k$ and $m$ if the system

$
\begin{aligned}
\begin{cases}
x+2y+z=4,\\
2x+4y+2z=8,\\
3x+6y+kz=m
\end{cases}
\end{aligned}
$

has infinitely many solutions.

**Solution.** The first two equations are dependent. For the third equation to be a multiple of the first, its coefficient row must be three times the first row:

$
(3,6,k)=3(1,2,1),
$

so $k=3$. The constants must obey the same relation:

$
m=3(4)=12.
$

All three equations then represent the same plane, so there are infinitely many solutions.

$
\boxed{k=3,\quad m=12}
$

### 10 - Evaluate a third-order determinant using row operations

**Original CHSE-style practice — not a PYQ**

**Question.** Evaluate

$
\begin{aligned}
D=\begin{vmatrix}
1&2&3\\
2&5&8\\
1&3&4
\end{vmatrix}
\end{aligned}
$

using elementary row operations.

**Solution.** Apply operations that do not change the determinant:

$
\begin{aligned}
R_2\to R_2-2R_1,
\qquad
R_3\to R_3-R_1.
\end{aligned}
$

Then

$
\begin{aligned}
D
&=\begin{vmatrix}
1&2&3\\
0&1&2\\
0&1&1
\end{vmatrix}\\
&=1\begin{vmatrix}1&2\\1&1\end{vmatrix}\\
&=1(1-2)=-1.
\end{aligned}
$

$
\boxed{D=-1}
$

## Source-count audit

| Source tier | Selected questions |
|---|---:|
| Elements of Mathematics, Class XII (2017), Chapter 5 | 9 |
| Government of Odisha Class XII Mathematics Workbook (2022), Chapter 5 | 13 |
| Original CHSE-style practice for distinct written-response skills | 8 |
| Verified annual CHSE Board-paper PYQs located in the reviewed public source set | 0 |
| **Total** | **30** |

Workbook items are explicitly practice material, not annual CHSE PYQs. Suggested 2/3/5-mark placement is an answer-depth guide; it is not a claim about official paper marks.
