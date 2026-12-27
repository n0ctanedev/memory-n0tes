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
A=\begin{bmatrix}
2&1&3\\
0&-1&4\\
1&2&5
\end{bmatrix}.
$

**Solution.** Delete row 3 and column 1:

$
M_{31}=\begin{vmatrix}1&3\\-1&4\end{vmatrix}
=1(4)-3(-1)=4+3.
$

$
\boxed{M_{31}=7}
$

### 4 - Find a cofactor using its sign

**Original CHSE-style practice — not a PYQ**

**Question.** Find the cofactor $C_{12}$ of the element in row 1, column 2 of

$
A=\begin{bmatrix}
1&2&3\\
4&5&6\\
7&8&9
\end{bmatrix}.
$

**Solution.** Delete row 1 and column 2:

$
M_{12}=\begin{vmatrix}4&6\\7&9\end{vmatrix}
=36-42=-6.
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

**Original CHSE-style practice — not a PYQ**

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

## Source-count audit

| Source tier | Selected questions |
|---|---:|
| Elements of Mathematics, Class XII (2017), Chapter 5 | 9 |
| Government of Odisha Class XII Mathematics Workbook (2022), Chapter 5 | 13 |
| Original CHSE-style practice for distinct written-response skills | 8 |
| Verified annual CHSE Board-paper PYQs located in the reviewed public source set | 0 |
| **Total** | **30** |

Workbook items are explicitly practice material, not annual CHSE PYQs. Suggested 2/3/5-mark placement is an answer-depth guide; it is not a claim about official paper marks.
