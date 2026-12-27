---
title: "Matrices — Boards Questions"
description: "Exactly 30 worked CHSE written-response questions in the prescribed 2-, 3- and 5-mark structure."
topic: maths
sidebar:
  label: "Boards Questions"
  order: 6
---

# Matrices — Boards Questions

**30 distinct written-response questions exactly.** The mark sections indicate suggested answer depth; they are not claimed to be the official allocations of a particular annual CHSE paper.

## Quick navigation

[2 Marks](#2-marks) · [3 Marks](#3-marks) · [5 Marks](#5-marks)

## 2 Marks

### 1 - Square matrix definition

**Government of Odisha Class XII CHSE Workbook (2022) · Chapter 4, Group D Q1 · Workbook practice, not a PYQ**

**Question.** Define a square matrix and give one example.

**Answer.** A matrix with the same number of rows and columns is called a square matrix. Its order is $n\times n$.

For example, $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ is a square matrix of order $2\times2$.

### 2 - Diagonal matrix definition

**Government of Odisha Class XII CHSE Workbook (2022) · Chapter 4, Group D Q2 · Workbook practice, not a PYQ**

**Question.** What is a diagonal matrix? State the condition on its entries.

**Answer.** A diagonal matrix is a square matrix in which every entry outside the main diagonal is zero. Its diagonal entries may be any real numbers.

Example: $\begin{bmatrix}2&0&0\\0&-1&0\\0&0&5\end{bmatrix}$.

### 3 - Identity matrix definition

**Government of Odisha Class XII CHSE Workbook (2022) · Chapter 4, Group D Q3 · Workbook practice, not a PYQ**

**Question.** Define an identity matrix of order $n$.

**Answer.** The identity matrix $I_n$ is a square matrix of order $n\times n$ with each diagonal entry equal to 1 and every off-diagonal entry equal to 0. For example, $I_2=\begin{bmatrix}1&0\\0&1\end{bmatrix}$.

### 4 - Equality of matrices

**Government of Odisha Class XII CHSE Workbook (2022) · Chapter 4, Group D Q4 · Workbook practice, not a PYQ**

**Question.** When are two matrices equal?

**Answer.** Two matrices are equal if and only if they have the same order and all corresponding entries are equal. Thus $A=B$ requires matching dimensions and $a_{ij}=b_{ij}$ for every valid pair $i,j$.

### 5 - Zero matrix definition

**Government of Odisha Class XII CHSE Workbook (2022) · Chapter 4, Group D Q6 · Workbook practice, not a PYQ**

**Question.** Define a zero (null) matrix.

**Answer.** A matrix is a zero matrix if every entry is zero. It is denoted by $O$; its order is specified when needed. For example, $O_{2\times3}=\begin{bmatrix}0&0&0\\0&0&0\end{bmatrix}$.

### 6 - Order and number of entries

**Original practice — suggested 2-mark response**

**Question.** State the order and number of entries of
$
A=\begin{bmatrix}1&0&2&-1\\3&4&5&6\end{bmatrix}.
$

**Answer.** There are 2 rows and 4 columns, so the order is $2\times4$. The number of entries is $2\cdot4=8$.

### 7 - Transpose of a rectangular matrix

**Original practice — suggested 2-mark response**

**Question.** Find the transpose of
$
A=\begin{bmatrix}2&-1&4\\0&3&5\end{bmatrix}.
$

**Answer.** Interchange rows and columns:
$
A^T=\begin{bmatrix}2&0\\-1&3\\4&5\end{bmatrix}.
$

### 8 - Inverse matrix definition

**Government of Odisha Class XII CHSE Workbook (2022) · Chapter 4, Group D Q11 · Workbook practice, not a PYQ**

**Question.** What is the inverse of a square matrix $A$?

**Answer.** A matrix $B$ is the inverse of a square matrix $A$ when both products equal the identity matrix of the same order:
$
AB=BA=I.
$
The inverse is written $A^{-1}$ and is unique if it exists.

### 9 - Construct a matrix from its general entry

**Government of Odisha Class XII CHSE Workbook (2022) · Chapter 4, Group D Q9 · Workbook practice, not a PYQ**

**Question.** Construct the $2\times3$ matrix whose entries are $a_{ij}=2i+3j$, for $i=1,2$ and $j=1,2,3$.

**Answer.** Evaluate the expression for each index:
$
\begin{aligned}
a_{11}=5,&\quad a_{12}=8,\quad a_{13}=11,\\
a_{21}=7,&\quad a_{22}=10,\quad a_{23}=13.
\end{aligned}
$
Therefore,
$
A=\begin{bmatrix}5&8&11\\7&10&13\end{bmatrix}.
$

### 10 - Test a symmetric matrix

**Original practice — suggested 2-mark response**

**Question.** Determine whether $A=\begin{bmatrix}4&-2\\-2&7\end{bmatrix}$ is symmetric.

**Answer.** Its transpose is
$
A^T=\begin{bmatrix}4&-2\\-2&7\end{bmatrix}=A.
$
Hence $A$ is symmetric.

## 3 Marks

### 1 - Transpose of a product

**Official CHSE Odisha Mathematics Question Bank (2023) · Matrices and Determinants section · Board-pattern question, not an annual PYQ**

**Question.** For compatible matrices $A$ and $B$, prove that $(AB)^T=B^TA^T$.

**Solution.** Let $A$ be $m\times n$ and $B$ be $n\times p$. The $(i,j)$ entry of $(AB)^T$ is
$
[(AB)^T]_{ij}=(AB)_{ji}=\sum_{k=1}^{n}a_{jk}b_{ki}.
$
The $(i,j)$ entry of $B^TA^T$ is
$
(B^TA^T)_{ij}=\sum_{k=1}^{n}b_{ki}a_{jk}.
$
Since real-number multiplication is commutative, these entries are equal for every $i,j$. Therefore $(AB)^T=B^TA^T$.

### 2 - Difference of products of symmetric matrices

**Elements of Mathematics, Class XII (2017) · Exercise 4(b), Q3(i) · Direct textbook question**

**Question.** If $A$ and $B$ are symmetric matrices of the same order and $AB\ne BA$, prove that $AB-BA$ is skew-symmetric.

**Solution.** Since $A^T=A$ and $B^T=B$,
$
\begin{aligned}
(AB-BA)^T
&=(AB)^T-(BA)^T\\
&=B^TA^T-A^TB^T\\
&=BA-AB\\
&=-(AB-BA).
\end{aligned}
$
Thus $(AB-BA)^T=-(AB-BA)$, so the matrix is skew-symmetric. The inequality $AB\ne BA$ means this skew-symmetric matrix is non-zero.

### 3 - Verify symmetric and skew-symmetric results

**Elements of Mathematics, Class XII (2017) · Exercise 4(b), Q5 · Direct textbook question**

**Question.** For
$
A=\begin{bmatrix}1&2&0\\0&1&3\\-2&5&3\end{bmatrix},
$
verify that $A+A^T$ is symmetric and $A-A^T$ is skew-symmetric.

**Solution.** First,
$
A^T=\begin{bmatrix}1&0&-2\\2&1&5\\0&3&3\end{bmatrix}.
$
Then
$
A+A^T=\begin{bmatrix}2&2&-2\\2&2&8\\-2&8&6\end{bmatrix}.
$
This matrix equals its transpose, so it is symmetric.

Also,
$
A-A^T=\begin{bmatrix}0&2&2\\-2&0&-2\\-2&2&0\end{bmatrix}.
$
Its transpose is its negative, so it is skew-symmetric.

### 4 - Add and subtract two matrices

**Original practice — suggested 3-mark response**

**Question.** For
$
A=\begin{bmatrix}2&-1\\0&3\end{bmatrix},\quad
B=\begin{bmatrix}4&5\\-2&1\end{bmatrix},
$
find $A+B$ and $A-B$.

**Solution.** Add or subtract corresponding entries:
$
A+B=\begin{bmatrix}6&4\\-2&4\end{bmatrix},\qquad
A-B=\begin{bmatrix}-2&-6\\2&2\end{bmatrix}.
$

### 5 - Multiply two square matrices

**Original practice — suggested 3-mark response**

**Question.** Calculate $AB$ for
$
A=\begin{bmatrix}1&2\\3&0\end{bmatrix},\quad
B=\begin{bmatrix}2&-1\\4&5\end{bmatrix}.
$

**Solution.** Row-by-column multiplication gives
$
\begin{aligned}
AB&=\begin{bmatrix}
1(2)+2(4)&1(-1)+2(5)\\
3(2)+0(4)&3(-1)+0(5)
\end{bmatrix}\\
&=\begin{bmatrix}10&9\\6&-3\end{bmatrix}.
\end{aligned}
$

### 6 - Decide product existence and order

**Original practice — suggested 3-mark response**

**Question.** Let $A$ be $2\times3$, $B$ be $3\times4$, and $C$ be $4\times2$. State whether $AB$, $BC$, $CA$ and $AC$ exist, and give the order of every defined product.

**Solution.**
- $AB$: $(2\times3)(3\times4)$ exists; order $2\times4$.
- $BC$: $(3\times4)(4\times2)$ exists; order $3\times2$.
- $CA$: $(4\times2)(2\times3)$ exists; order $4\times3$.
- $AC$: $(2\times3)(4\times2)$ is undefined because the inner dimensions 3 and 4 differ.

### 7 - Show that a matrix is its own inverse

**Elements of Mathematics, Class XII (2017) · Exercise 4(b), Q8 · Direct textbook question**

**Question.** Show that
$
A=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$
is its own inverse.

**Solution.** Multiply $A$ by itself:
$
\begin{aligned}
A^2=\begin{bmatrix}0&1\\1&0\end{bmatrix}
\begin{bmatrix}0&1\\1&0\end{bmatrix}
&=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I_2.
\end{aligned}
$
Thus $A^{-1}=A$.

### 8 - Prove the identity matrix is its own inverse

**Elements of Mathematics, Class XII (2017) · Exercise 4(b), Q6 · Direct textbook question**

**Question.** Prove that the unit matrix is its own inverse. Is the converse true?

**Solution.** For an identity matrix $I_n$,
$
I_nI_n=I_n,
$
so $I_n^{-1}=I_n$.

The converse is false. The matrix
$
A=\begin{bmatrix}1&0\\0&-1\end{bmatrix}
$
satisfies $A^2=I_2$, so $A^{-1}=A$, but $A\ne I_2$. Hence a matrix may be its own inverse without being the identity matrix.

### 9 - Find a scalar matrix expression

**Original practice — suggested 3-mark response**

**Question.** If
$
A=\begin{bmatrix}1&2\\-1&0\end{bmatrix},\quad
B=\begin{bmatrix}0&3\\4&-2\end{bmatrix},
$
find $2A-3B$.

**Solution.**
$
2A=\begin{bmatrix}2&4\\-2&0\end{bmatrix},\qquad
3B=\begin{bmatrix}0&9\\12&-6\end{bmatrix}.
$
Therefore,
$
2A-3B=\begin{bmatrix}2&-5\\-14&6\end{bmatrix}.
$

### 10 - Demonstrate non-commutative multiplication

**Original practice — suggested 3-mark response**

**Question.** Show that matrix multiplication is not commutative in general by calculating both products for
$
A=\begin{bmatrix}1&1\\0&2\end{bmatrix},\quad
B=\begin{bmatrix}0&1\\3&1\end{bmatrix}.
$

**Solution.**
$
AB=\begin{bmatrix}3&2\\6&2\end{bmatrix},\qquad
BA=\begin{bmatrix}0&2\\3&5\end{bmatrix}.
$
Since $AB\ne BA$, matrix multiplication is not commutative in general.

## 5 Marks

### 1 - Classify symmetric and skew-symmetric matrices

**Elements of Mathematics, Class XII (2017) · Exercise 4(b), Q1 · Direct textbook question**

**Question.** Classify each of the following matrices as symmetric, skew-symmetric, both or neither:

(i) $\begin{bmatrix}0&1\\1&0\end{bmatrix}$;
(ii) $\begin{bmatrix}x&1&2\\-1&y&3\\-2&-3&z\end{bmatrix}$, where $x,y,z$ are not all zero;
(iii) $\begin{bmatrix}1&0&3\\0&-1&2\\3&2&1\end{bmatrix}$;
(iv) $\begin{bmatrix}0&1&2\\-1&0&3\\-2&-3&0\end{bmatrix}$;
(v) $O_3$;
(vi) $\begin{bmatrix}1&-1&2\\1&1&-3\\-2&3&1\end{bmatrix}$;
(vii) $\begin{bmatrix}0&0&1\\0&0&-2\\-1&2&0\end{bmatrix}$.

**Solution.** Use the tests $A^T=A$ for symmetry and $A^T=-A$ for skew-symmetry.

- (i) Symmetric: its off-diagonal entries are equal.
- (ii) Neither. The entries 1 and -1 in reflected positions rule out symmetry. A skew-symmetric real matrix must have $x=y=z=0$, which is excluded by the condition that they are not all zero.
- (iii) Symmetric: every pair of reflected off-diagonal entries is equal.
- (iv) Skew-symmetric: its diagonal is zero and reflected off-diagonal entries are negatives.
- (v) Both: $O_3^T=O_3=-O_3$.
- (vi) Neither: its diagonal entries are non-zero, so it cannot be skew-symmetric; its reflected entries -1 and 1 are unequal, so it is not symmetric.
- (vii) Skew-symmetric: the diagonal is zero and reflected entries are negatives.

### 2 - Test statements about symmetric and skew-symmetric matrices

**Elements of Mathematics, Class XII (2017) · Exercise 4(b), Q2 · Direct textbook question**

**Question.** State whether each statement is true or false, giving a reason:

(i) If $A,B$ are symmetric matrices of the same order and $AB-BA\ne O$, then $AB$ is not symmetric.

(ii) For every square matrix $A$, $AA^T$ is symmetric.

(iii) If $A$ is skew-symmetric, then $A^2$ is skew-symmetric.

(iv) If $A$ is symmetric, then every positive integral power of $A$ is symmetric.

(v) If $A$ is symmetric, then $A-A^T$ is both symmetric and skew-symmetric.

(vi) For every square matrix $A$, $(A-A^T)^2$ is skew-symmetric.

(vii) Every matrix that is not symmetric is skew-symmetric.

**Solution.**

(i) **True.** If $A,B$ are symmetric, $(AB)^T=B^TA^T=BA$. If $AB$ were symmetric, then $AB=(AB)^T=BA$, contradicting $AB-BA\ne O$.

(ii) **True.** $(AA^T)^T=(A^T)^TA^T=AA^T$.

(iii) **False.** For skew-symmetric $A$, $(A^2)^T=(A^T)^2=(-A)^2=A^2$. Its square is symmetric, not generally skew-symmetric.

(iv) **True.** $(A^n)^T=(A^T)^n=A^n$ for every positive integer $n$.

(v) **True.** Since $A^T=A$, $A-A^T=O$, and the zero matrix is both symmetric and skew-symmetric.

(vi) **False.** $A-A^T$ is skew-symmetric, and the square of a real skew-symmetric matrix is symmetric, not generally skew-symmetric.

(vii) **False.** For example, $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ is neither symmetric nor skew-symmetric.

### 3 - Express matrices as sums of symmetric and skew-symmetric matrices

**Elements of Mathematics, Class XII (2017) · Exercise 4(b), Q9 · Direct textbook question**

**Question.** Express each of the following matrices as the sum of a symmetric matrix and a skew-symmetric matrix:

(i) $\begin{bmatrix}1&2&3\\4&0&1\\-1&5&-2\end{bmatrix}$;

(ii) $\begin{bmatrix}2&-1&3\\5&7&-2\\1&4&6\end{bmatrix}$;

(iii) $\begin{bmatrix}x&a&b\\a&y&c\\b&c&z\end{bmatrix}$;

(iv) $\begin{bmatrix}0&x\\-x&0\end{bmatrix}$;

(v) $\begin{bmatrix}1&5\\7&-3\end{bmatrix}$;

(vi) $\begin{bmatrix}4&-3\\1&2\end{bmatrix}$;

(vii) $\begin{bmatrix}0&1\\1&0\end{bmatrix}$.

**Solution.** For every square matrix $A$, use
$
S=\frac{A+A^T}{2},\qquad K=\frac{A-A^T}{2},\qquad A=S+K.
$
Then $S^T=S$ and $K^T=-K$.

(i)
$
\begin{aligned}
\begin{bmatrix}1&2&3\\4&0&1\\-1&5&-2\end{bmatrix}
&=
\begin{bmatrix}1&3&1\\3&0&3\\1&3&-2\end{bmatrix}
+
\begin{bmatrix}0&-1&2\\1&0&-2\\-2&2&0\end{bmatrix}.
\end{aligned}
$

(ii)
$
\begin{aligned}
\begin{bmatrix}2&-1&3\\5&7&-2\\1&4&6\end{bmatrix}
&=
\begin{bmatrix}2&2&2\\2&7&1\\2&1&6\end{bmatrix}
+
\begin{bmatrix}0&-3&1\\3&0&-3\\-1&3&0\end{bmatrix}.
\end{aligned}
$

(iii) The matrix is already symmetric, so take $S=A$ and $K=O$.

(iv) The matrix is already skew-symmetric, so take $S=O$ and $K=A$.

(v)
$
\begin{aligned}
\begin{bmatrix}1&5\\7&-3\end{bmatrix}
&=
\begin{bmatrix}1&6\\6&-3\end{bmatrix}
+
\begin{bmatrix}0&-1\\1&0\end{bmatrix}.
\end{aligned}
$

(vi)
$
\begin{aligned}
\begin{bmatrix}4&-3\\1&2\end{bmatrix}
&=
\begin{bmatrix}4&-1\\-1&2\end{bmatrix}
+
\begin{bmatrix}0&-2\\2&0\end{bmatrix}.
\end{aligned}
$

(vii) The matrix is symmetric, so take $S=A$ and $K=O$.

### 4 - Verify a given inverse by two-sided multiplication

**Official CHSE Odisha Mathematics Question Bank (2023) · Matrices and Determinants Q1 · Board-pattern question, not an annual PYQ**

**Question.** For
$
A=\begin{bmatrix}2&5\\3&1\end{bmatrix},\qquad
B=\frac1{13}\begin{bmatrix}-1&5\\3&-2\end{bmatrix},
$
verify that $B$ is the inverse of $A$.

**Solution.** Calculate the first product:
$
\begin{aligned}
AB&=\frac1{13}
\begin{bmatrix}
2(-1)+5(3)&2(5)+5(-2)\\
3(-1)+1(3)&3(5)+1(-2)
\end{bmatrix}\\
&=\frac1{13}\begin{bmatrix}13&0\\0&13\end{bmatrix}=I_2.
\end{aligned}
$
Now calculate the reverse product:
$
\begin{aligned}
BA&=\frac1{13}
\begin{bmatrix}
(-1)2+5(3)&(-1)5+5(1)\\
3(2)+(-2)3&3(5)+(-2)1
\end{bmatrix}\\
&=\frac1{13}\begin{bmatrix}13&0\\0&13\end{bmatrix}=I_2.
\end{aligned}
$
Both products equal the identity; therefore $B=A^{-1}$.

### 5 - Prove uniqueness of the inverse

**Original practice — suggested 5-mark response**

**Question.** Prove that the inverse of a square matrix, if it exists, is unique.

**Solution.** Suppose $B$ and $C$ are both inverses of $A$. Then
$
AB=BA=I,\qquad AC=CA=I.
$
Using associativity and the identity property,
$
\begin{aligned}
B&=BI\\
&=B(AC)\\
&=(BA)C\\
&=IC\\
&=C.
\end{aligned}
$
Therefore $B=C$, proving that the inverse is unique.

### 6 - Solve a matrix equation

**Original practice — suggested 5-mark response**

**Question.** If
$
\begin{aligned}
2X+\begin{bmatrix}1&-2\\3&0\end{bmatrix}
&=\begin{bmatrix}7&4\\-1&8\end{bmatrix},
\end{aligned}
$
find $X$.

**Solution.** Subtract the known matrix:
$
\begin{aligned}
2X=\begin{bmatrix}7&4\\-1&8\end{bmatrix}
-\begin{bmatrix}1&-2\\3&0\end{bmatrix}
&=\begin{bmatrix}6&6\\-4&8\end{bmatrix}.
\end{aligned}
$
Divide every entry by 2:
$
X=\begin{bmatrix}3&3\\-2&4\end{bmatrix}.
$

### 7 - Prove uniqueness of the symmetric and skew-symmetric split

**Original practice — suggested 5-mark response**

**Question.** Prove that every real square matrix can be written uniquely as the sum of a symmetric matrix and a skew-symmetric matrix.

**Solution.** For a real square matrix $A$, put
$
S=\frac{A+A^T}{2},\qquad K=\frac{A-A^T}{2}.
$
Then $S+K=A$. Also,
$
\begin{aligned}
S^T=\frac{A^T+A}{2}=S,\qquad
K^T=\frac{A^T-A}{2}=-K.
\end{aligned}
$
Thus $S$ is symmetric and $K$ is skew-symmetric.

For uniqueness, suppose $A=S_1+K_1=S_2+K_2$, where each $S_i$ is symmetric and each $K_i$ is skew-symmetric. Then
$
S_1-S_2=-(K_1-K_2).
$
The left side is symmetric and the right side is skew-symmetric. A real matrix that is both symmetric and skew-symmetric must be zero. Hence $S_1=S_2$ and $K_1=K_2$. The decomposition is unique.

### 8 - Exhibit non-zero matrices with zero product

**Original practice — suggested 5-mark response**

**Question.** Find two non-zero matrices of order $2\times2$ whose product is the zero matrix, and verify the result.

**Solution.** Choose
$
A=\begin{bmatrix}1&-1\\0&0\end{bmatrix},\qquad
B=\begin{bmatrix}1&0\\1&0\end{bmatrix}.
$
Neither matrix is zero. Their product is
$
\begin{aligned}
AB=\begin{bmatrix}1(1)+(-1)(1)&0\\0&0\end{bmatrix}
&=\begin{bmatrix}0&0\\0&0\end{bmatrix}=O_2.
\end{aligned}
$
Thus non-zero matrices can have zero product. The cancellation property of real-number multiplication does not hold for matrices.

### 9 - Calculate products to test commutativity

**Original practice — suggested 5-mark response**

**Question.** For
$
A=\begin{bmatrix}1&2\\0&1\end{bmatrix},\qquad
B=\begin{bmatrix}2&0\\3&1\end{bmatrix},
$
calculate $AB$ and $BA$, and hence decide whether $A$ and $B$ commute.

**Solution.**
$
AB=\begin{bmatrix}8&2\\3&1\end{bmatrix},\qquad
BA=\begin{bmatrix}2&4\\3&7\end{bmatrix}.
$
Since these products are unequal, $A$ and $B$ do not commute.

### 10 - Find a parameter for symmetry

**Original practice — suggested 5-mark response**

**Question.** Find $k$ for which
$
A=\begin{bmatrix}2&k&-1\\3&4&5\\-1&5&6\end{bmatrix}
$
is symmetric.

**Solution.** Symmetry requires $a_{ij}=a_{ji}$ for every off-diagonal pair. From positions $(1,2)$ and $(2,1)$, $k=3$. The other pairs already match: $a_{13}=a_{31}=-1$ and $a_{23}=a_{32}=5$. Hence $k=3$.

## Source-count audit

| Source tier | Selected questions |
|---|---:|
| Elements of Mathematics, Class XII (2017), Exercise 4(b) | 7 |
| Official CHSE Odisha Mathematics Question Bank | 2 |
| Government of Odisha Class XII CHSE Workbook (2022) | 7 |
| Original practice — not a PYQ | 14 |
| **Total** | **30** |

No annual CHSE Board-paper year or official examination mark allocation is claimed for the question-bank/workbook items.
