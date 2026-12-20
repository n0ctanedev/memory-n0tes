---
title: "Relations and Functions — Boards Questions"
description: "Thirty CHSE Odisha written-response questions with worked solutions and verified textbook/government-source provenance."
topic: maths
sidebar:
  label: "Boards Questions"
  order: 3
---

# Relations and Functions — Boards Questions

Thirty written-response problems on the CHSE M1 syllabus. Labels identify the source type; practice mark values are guidance, not official allocations.

## Quick navigation

- [Relations and relation properties](#relations-and-relation-properties)
- [Equivalence relations](#equivalence-relations)
- [Functions: one-one and onto](#functions-one-one-and-onto)

## Relations and relation properties

### Q01 — Classifying relations (3 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(a), Q1; printed p. 8 (PDF p. 17).

For $A=\{a,b,c,d\}$, classify each of the following relations by checking reflexivity, symmetry and transitivity. State which are equivalence relations.

(i) $\{(a,a),(b,b)\}$;
(ii) $\{(a,a),(b,b),(c,c),(d,d)\}$;
(iii) $\{(a,b),(b,a),(b,d),(d,b)\}$;
(iv) $\{(b,c),(b,d),(c,d)\}$;
(v) $\{(a,a),(b,b),(c,c),(d,d),(a,d),(a,c),(d,a),(c,a),(c,d),(d,c)\}$.

**Solution**

(i) Symmetric and transitive, but not reflexive: $(c,c)$ and $(d,d)$ are absent.

(ii) Reflexive, symmetric and transitive; it is the identity relation and hence an equivalence relation.

(iii) Symmetric, but neither reflexive nor transitive. For example, $(a,b),(b,a)\in R$ but $(a,a)\notin R$.

(iv) Transitive: the only nontrivial chain $(b,c),(c,d)$ has $(b,d)\in R$. It is neither reflexive nor symmetric.

(v) This relation contains every ordered pair within $\{a,c,d\}$, and the singleton pair $(b,b)$, with no pairs between the two blocks. It is reflexive, symmetric and transitive; its equivalence classes are $\{a,c,d\}$ and $\{b\}$.

### Q02 — Constructing relations with prescribed properties (5 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(a), Q6; printed p. 9 (PDF p. 18).

Give an example of a relation satisfying each condition:

(i) reflexive and symmetric but not transitive;
(ii) reflexive and transitive but not symmetric;
(iii) symmetric and transitive but not reflexive;
(iv) reflexive but neither symmetric nor transitive;
(v) transitive but neither reflexive nor symmetric;
(vi) an empty relation;
(vii) a universal relation.

**Solution**

Take $A=\{1,2,3\}$ for (i), (iv) and (v), and $A=\{1,2\}$ for (ii) and (iii).

(i) $R=\{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)\}$. It is reflexive and symmetric; it is not transitive because $(1,2),(2,3)\in R$ but $(1,3)\notin R$.

(ii) $R=\{(1,1),(2,2),(1,2)\}$. It is reflexive and transitive, but not symmetric because $(2,1)\notin R$.

(iii) On $A=\{1,2\}$, $R=\{(1,1)\}$ is symmetric and transitive but not reflexive on A.

(iv) $R=\{(1,1),(2,2),(3,3),(1,2),(2,3)\}$. It is reflexive, not symmetric, and not transitive because $(1,2),(2,3)\in R$ but $(1,3)\notin R$.

(v) $R=\{(1,2),(2,3),(1,3)\}$ is transitive, but not reflexive or symmetric.

(vi) The empty relation is $R=\varnothing$.

(vii) The universal relation is $R=A\times A$.

### Q03 — Tabular forms and relation properties (5 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(a), Q2(i)–(iv); printed pp. 8–9 (PDF pp. 17–18).

For each relation below, write its roster form and test reflexivity, symmetry and transitivity.

(i) $R=\{(x,y):2x-y=0\}$ on $A=\{1,2,\ldots,13\}$.
(ii) $R=\{(x,y):x\text{ divides }y\}$ on $A=\{1,2,3,4,5,6\}$.
(iii) $R=\{(x,y):x\text{ divides }2-y\}$ on $A=\{1,2,3,4,5\}$.
(iv) $R=\{(x,y):y\le x\le4\}$ on $A=\{1,2,3,4,5\}$.

**Solution**

(i)
$
R=\{(1,2),(2,4),(3,6),(4,8),(5,10),(6,12)\}.
$
It is neither reflexive nor symmetric nor transitive. For transitivity, $(1,2),(2,4)\in R$ but $(1,4)\notin R$.

(ii)
$R=\{(1,1),(1,2),(1,3),(1,4),(1,5),(1,6),(2,2),(2,4),(2,6),(3,3),(3,6),(4,4),(5,5),(6,6)\}$.
It is reflexive and transitive, but not symmetric: $(1,2)\in R$ while $(2,1)\notin R$.

(iii)
$R=\{(1,1),(1,2),(1,3),(1,4),(1,5),(2,2),(2,4),(3,2),(3,5),(4,2),(5,2)\}$.
It is not reflexive (for example, $(3,3)\notin R$), not symmetric ($(1,2)\in R$, but $(2,1)\notin R$), and not transitive ($(3,2),(2,4)\in R$, but $(3,4)\notin R$).

(iv)
$R=\{(1,1),(2,1),(2,2),(3,1),(3,2),(3,3),(4,1),(4,2),(4,3),(4,4)\}$.
It is not reflexive because $(5,5)\notin R$; it is not symmetric because $(2,1)\in R$ but $(1,2)\notin R$. It is transitive because $z\le y\le x\le4$ implies $z\le x\le4$.

### Q04 — Inverse of a relation (2 marks)

**Source:** Odisha Government CHSE Mathematics Workbook-cum-Question Bank, Class XII, Chapter 1, Group D, Q14 (chapter printed p. 9).

Let $R$ be the relation from $\{11,12,13\}$ to $\{8,10,12\}$ defined by $y=x-3$. Find $R^{-1}$.

**Solution**

The pairs satisfying the condition are $(11,8)$ and $(13,10)$. Therefore
$
R^{-1}=\{(8,11),(10,13)\}.
$

### Q05 — Classifying six relations on the integers (5 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(a), Q3(i)–(vi); printed p. 9 (PDF p. 18).

For each relation, test reflexivity, symmetry and transitivity on the stated set.

(i) $mRn\iff m-n\ge7$ on $\mathbb Z$.
(ii) $mRn\iff 2\mid(m+n)$ on $\mathbb Z$.
(iii) $mRn\iff m+n$ is not divisible by $3$ on $\mathbb Z$.
(iv) $mRn\iff m/n$ is an integer power of $5$ on $\mathbb Z-\{0\}$.
(v) $mRn\iff mn$ is divisible by $2$ on $\mathbb Z$.
(vi) $mRn\iff 3\mid(m-n)$ on $\{1,2,\ldots,10\}$.

**Solution**

(i) Not reflexive, not symmetric, but transitive: two differences each at least 7 add to at least 14.

(ii) Reflexive because $2\mid2m$; symmetric because addition is commutative; transitive because if $m+n$ and $n+p$ are even, then $m+p$ is even. It is an equivalence relation.

(iii) Symmetric, since $m+n=n+m$. It is not reflexive (take $m=0$), and not transitive: $0R1$ and $1R0$, but $0\not R0$.

(iv) Under the standard meaning $m/n=5^k$ for some $k\in\mathbb Z$, it is reflexive ($k=0$), symmetric (replace $k$ by $-k$) and transitive (add exponents). If “power” is intended to mean only positive integer exponents, symmetry fails; the exponent convention must be stated.

(v) Symmetric, because $mn=nm$. It is not reflexive (for odd $m$, $m^2$ is odd), and not transitive: $1R2$ and $2R1$, but $1\not R1$.

(vi) Reflexive, symmetric and transitive by the congruence-modulo-3 properties. It is an equivalence relation.

### Q06 — Bounded-sum relation (3 marks)

**Source:** Odisha Government CHSE Mathematics Workbook-cum-Question Bank, Class XII, Chapter 1, Group B, Q9 (chapter printed p. 11).

On $\mathbb Z$, define $mRn$ if $-10\le m+n\le10$. Test whether $R$ is reflexive, symmetric and transitive.

**Solution**

It is not reflexive: for $m=6$, $m+m=12$, which is outside the interval. It is symmetric because $m+n=n+m$. It is not transitive: $10R0$ and $0R10$, but $10\not R10$ because $10+10=20$.

### Q07 — Relations induced by partitions (5 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(a), Q4; printed p. 9 (PDF p. 18).

For $X=\{1,2,3,4\}$, write the equivalence relation and equivalence classes corresponding to each partition:

(i) $\{\{1\},\{2\},\{3,4\}\}$;
(ii) $\{\{1,2,3\},\{4\}\}$;
(iii) $\{\{1,2,3,4\}\}$.

**Solution**

(i)
$
R=\{(1,1),(2,2),(3,3),(3,4),(4,3),(4,4)\}.
$
The classes are $[1]=\{1\}$, $[2]=\{2\}$, and $[3]=[4]=\{3,4\}$.

(ii)
$
R=\{(i,j):i,j\in\{1,2,3\}\}\cup\{(4,4)\}.
$
The classes are $[1]=[2]=[3]=\{1,2,3\}$ and $[4]=\{4\}$.

(iii) $R=X\times X$, containing all 16 ordered pairs. Every element has the single equivalence class $X$.

### Q08 — Relation from a formula (2 marks)

**Source:** CHSE Odisha official Mathematics Question Bank, One Mark Questions, Q11; written-response expansion.

Let $R=\{(x,x^3):x\text{ is a prime number less than }5\}$. Find the domain and range.

**Solution**

The primes less than $5$ are $2$ and $3$. Hence
$R=\{(2,8),(3,27)\},\quad \operatorname{Dom}(R)=\{2,3\},\quad \operatorname{Ran}(R)=\{8,27\}$.

### Q09 — Number of relations (2 marks)

**Source:** CHSE Odisha official Mathematics Question Bank, One Mark Questions, Q2/Q8; written-response expansion.

If a finite set $A$ has $n$ elements, derive the number of relations on $A$.

**Solution**

A relation on $A$ is any subset of $A\times A$. Since $|A\times A|=n^2$, each of its $n^2$ ordered pairs may independently be included or excluded. Therefore the number of relations is
$
\boxed{2^{n^2}}.
$

### Q10 — Number of relations between sets (2 marks)

**Source:** CHSE Odisha official Mathematics Question Bank, One Mark Questions, Q1.

If $|A|=m$ and $|B|=n$, find the number of relations from $A$ to $B$.

**Solution**

There are $mn$ ordered pairs in $A\times B$. Every relation is a subset of this Cartesian product, so the number is $\boxed{2^{mn}}$.

## Equivalence relations

### Q11 — A symmetric relation that is not an equivalence relation (3 marks)

**Source:** Original CHSE-pattern practice — not a PYQ.

On $\mathbb Z$, define $mRn$ if $m+n=0$. Test reflexivity, symmetry and transitivity.

**Solution**

It is not reflexive because $m+m=0$ holds only for $m=0$. It is symmetric because $m+n=0\Rightarrow n+m=0$. It is not transitive: $1R(-1)$ and $(-1)R1$, but $1\not R1$. Hence it is not an equivalence relation.

### Q12 — Congruence modulo an integer (3 marks)

**Source:** Odisha Government CHSE Mathematics Workbook-cum-Question Bank, Class XII, Chapter 1, Group D, Q3 (chapter printed p. 9).

Explain the relation $a\equiv b\pmod 5$ on $\mathbb Z$, and prove that it is an equivalence relation.

**Solution**

It means $5\mid(a-b)$. Reflexivity follows from $5\mid0$. If $5\mid(a-b)$, then $5\mid(b-a)$, proving symmetry. If $5\mid(a-b)$ and $5\mid(b-c)$, then $5\mid[(a-b)+(b-c)]=a-c$, proving transitivity. Hence it is an equivalence relation.

### Q13 — Equivalence relation on real numbers (5 marks)

**Source:** Odisha Government CHSE Mathematics Workbook-cum-Question Bank, Class XII, Chapter 1, Group C, Q3 (chapter printed p. 17).

On $\mathbb R$, define $aRb$ if $a-b\in\mathbb Z$. Prove that $R$ is an equivalence relation.

**Solution**

For every $a$, $a-a=0\in\mathbb Z$; hence $aRa$.

If $aRb$, then $a-b=k$ for some $k\in\mathbb Z$. Thus $b-a=-k\in\mathbb Z$, so $bRa$.

If $aRb$ and $bRc$, write $a-b=k$ and $b-c=l$, where $k,l\in\mathbb Z$. Then $a-c=k+l\in\mathbb Z$, so $aRc$. Therefore $R$ is an equivalence relation.

### Q14 — Intersection of equivalence relations (5 marks)

**Source:** Odisha Government CHSE Mathematics Workbook-cum-Question Bank, Class XII, Chapter 1, Group C, Q6 (chapter printed p. 17).

If $R$ and $S$ are equivalence relations on a set $A$, prove that $R\cap S$ is also an equivalence relation.

**Solution**

For every $a\in A$, $(a,a)\in R$ and $(a,a)\in S$; hence $(a,a)\in R\cap S$. Thus the intersection is reflexive.

If $(a,b)\in R\cap S$, then it belongs to both $R$ and $S$. Their symmetry gives $(b,a)\in R$ and $(b,a)\in S$, so $(b,a)\in R\cap S$.

If $(a,b),(b,c)\in R\cap S$, transitivity of each relation gives $(a,c)\in R$ and $(a,c)\in S$. Thus $(a,c)\in R\cap S$. All three properties hold.

### Q15 — Equivalence class (3 marks)

**Source:** Original CHSE-pattern practice; based on the official M1 equivalence-relation scope.

On $\mathbb Z$, define $aRb$ if $a-b$ is divisible by $4$. Find the equivalence classes of $0,1,2,3$.

**Solution**

Two integers are equivalent exactly when they have the same remainder on division by $4$. Thus
$
[0]=4\mathbb Z,\quad [1]=4\mathbb Z+1,
$
$
[2]=4\mathbb Z+2,\quad [3]=4\mathbb Z+3.
$
These four classes are disjoint and their union is $\mathbb Z$.

### Q16 — Smallest equivalence relation (5 marks)

**Source:** Original CHSE-pattern practice — not a PYQ.

Let $A=\{1,2,3\}$ and $R=\{(1,2),(2,3)\}$. Find the smallest equivalence relation on $A$ containing $R$.

**Solution**

Reflexivity requires $(1,1),(2,2),(3,3)$. Symmetry requires $(2,1),(3,2)$. Transitivity applied to $(1,2)$ and $(2,3)$ requires $(1,3)$, and symmetry then requires $(3,1)$. Hence every pair in $A\times A$ is required:
$
\boxed{S=A\times A}.
$
It is an equivalence relation and is contained in every equivalence relation containing $R$, so it is the smallest one.

### Q17 — Domain and range of an equivalence relation (3 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(a), Q5; printed p. 9 (PDF p. 18).

If $R$ is an equivalence relation on a set $X$, prove that $\operatorname{dom}R=\operatorname{ran}R=X$.

**Solution**

Since $R$ is reflexive, $(x,x)\in R$ for every $x\in X$. Thus every $x\in X$ appears as a first component and as a second component, so $X\subseteq\operatorname{dom}R$ and $X\subseteq\operatorname{ran}R$. Because $R\subseteq X\times X$, both the domain and range are subsets of $X$. Therefore
$
\boxed{\operatorname{dom}R=\operatorname{ran}R=X}.
$

### Q18 — Symmetric relation and inverse (3 marks)

**Source:** CHSE Odisha official Mathematics Question Bank, One Mark Questions, Q5 (concept expanded; the source prompt asks for an example with $R=R^{-1}$).

Prove that a relation $R$ on $A$ is symmetric if and only if $R=R^{-1}$.

**Solution**

If $R$ is symmetric, $(a,b)\in R\Rightarrow(b,a)\in R$, so every pair of $R$ is in $R^{-1}$, and conversely; hence $R=R^{-1}$.

If $R=R^{-1}$ and $(a,b)\in R$, then $(b,a)\in R^{-1}=R$. Thus $R$ is symmetric.

## Functions: one-one and onto

### Q19 — One-one function on finite sets (2 marks)

**Source:** Odisha Government CHSE Mathematics Workbook-cum-Question Bank, Class XII, Chapter 1, Group C, Q14 (chapter printed p. 8).

Let $A=\{1,2,3\}$, $B=\{4,5,6,7\}$ and $f=\{(1,4),(2,5),(3,6)\}$. Is $f$ one-one?

**Solution**

The images $4,5,6$ are pairwise distinct. Therefore different elements of $A$ have different images, and $f$ is one-one.

### Q20 — Classifying nine functions (5 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(b), Q3(a)–(i); printed p. 24 (PDF p. 33).

For each function, state whether it is injective, surjective, bijective or none of these.

(a) $f:\mathbb R\to\mathbb R$, $f(x)=x^2$.
(b) $f:\mathbb R\to[-1,1]$, $f(x)=\sin x$.
(c) $f:\mathbb R^+\to\mathbb R^+$, $f(x)=x+\frac1x$.
(d) $f:\mathbb R\to\mathbb R$, $f(x)=x^3+1$.
(e) $f:(-1,1)\to\mathbb R$, $f(x)=\frac{x}{1-x^2}$.
(f) $f:\mathbb R\to\mathbb R$, $f(x)=\lfloor x\rfloor$.
(g) $f:\mathbb R\to\mathbb R$, $f(x)=|x|$.
(h) $f:\mathbb R\to\mathbb R$, $f(x)=\operatorname{sgn}x$.
(i) The identity function $f:\mathbb R\to\mathbb R$.

**Solution**

| Part | Classification | Reason |
|---|---|---|
| (a) | Neither | $f(1)=f(-1)$; negative values are not attained. |
| (b) | Surjective, not injective | Its range is $[-1,1]$, but it is periodic. |
| (c) | Neither | $f(x)=f(1/x)$; its range is $[2,\infty)$, not $\mathbb R^+$. |
| (d) | Bijective | Strictly increasing cubic with range $\mathbb R$. |
| (e) | Bijective | $f'(x)=\frac{1+x^2}{(1-x^2)^2}>0$ and the endpoint limits are $-\infty,+\infty$. |
| (f) | Neither | It is many-one and its range is $\mathbb Z$, not $\mathbb R$. |
| (g) | Neither | $f(x)=f(-x)$ and its range is $[0,\infty)$. |
| (h) | Neither | Its range is $\{-1,0,1\}$ and many inputs share an image. |
| (i) | Bijective | Every real number is its own unique image. |

### Q21 — Proving four functions injective (5 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(b), Q4(i)–(iv); printed p. 24 (PDF p. 33).

Prove that each of the following functions is injective:

(i) $f(x)=\sin x$ on $[0,\pi/2]$.
(ii) $f(x)=\cos x$ on $[0,\pi]$.
(iii) $f(x)=\log_a x$ on $(0,\infty)$, where $a>0$, $a\ne1$.
(iv) $f(x)=a^x$ on $\mathbb R$, where $a>0$, $a\ne1$.

**Solution**

(i) $\sin x$ is strictly increasing on $[0,\pi/2]$.
(ii) $\cos x$ is strictly decreasing on $[0,\pi]$.
(iii) $\log_a x$ is strictly monotonic: increasing if $a>1$, decreasing if $0<a<1$.
(iv) $a^x$ is strictly monotonic: increasing if $a>1$, decreasing if $0<a<1$.

A strictly monotonic function is injective, so all four are one-one.

### Q22 — Bijective function (3 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(b), Q1; printed p. 24 (PDF p. 33).

Let $X=\{x,y\}$, $Y=\{u,v\}$. List all functions from $X$ to $Y$, and identify the bijections.

**Solution**

There are $2^2=4$ functions:
$
\{(x,u),(y,u)\},\ \{(x,u),(y,v)\},
$
$
\{(x,v),(y,u)\},\ \{(x,v),(y,v)\}.
$
The middle two functions are one-one and onto, hence bijective. The first and last are constant and are neither one-one nor onto.

### Q23 — Counting functions and injections (3 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(b), Q2(i)–(ii); printed p. 24 (PDF p. 33).

Let $|X|=m$ and $|Y|=n$. Find (i) the total number of functions $X\to Y$, and (ii) the number of one-one functions for $m<n$, $m>n$ and $m=n$.

**Solution**

Each of the $m$ elements of $X$ has $n$ independent image choices, so the total number is $\boxed{n^m}$.

For an injection, distinct elements must have distinct images: $N_{\mathrm{1-1}}=\frac{n!}{(n-m)!}$ when $m\le n$, and $N_{\mathrm{1-1}}=0$ when $m>n$. When $m=n$, this becomes $n!$.

### Q24 — Onto function (3 marks)

**Source:** Original CHSE-pattern practice; based on the official M1 one-one/onto scope.

Let $A=\{1,2,3,4\}$, $B=\{a,b,c\}$ and $f:A\to B$ be defined by $f(1)=a,\ f(2)=b,\ f(3)=c,\ f(4)=a$. Determine whether $f$ is one-one and onto.

**Solution**

It is not one-one because $f(1)=f(4)=a$ for distinct inputs. Its range is $\{a,b,c\}=B$, so it is onto.

### Q25 — Examples of function types (3 marks)

**Source:** Elements of Mathematics, Class XII, Exercise 1(b), Q6(i)–(iv); printed p. 25 (PDF p. 34).

Give one example each of a function that is (i) surjective but not injective, (ii) injective but not surjective, (iii) neither injective nor surjective, and (iv) bijective.

**Solution**

(i) $f:\mathbb R\to[0,\infty)$, $f(x)=x^2$ is onto but not one-one.
(ii) $f:\mathbb R\to\mathbb R$, $f(x)=e^x$ is one-one but not onto.
(iii) $f:\mathbb R\to\mathbb R$, $f(x)=x^2$ is neither one-one nor onto.
(iv) $f:\mathbb R\to\mathbb R$, $f(x)=x^3$ is bijective.

### Q26 — Onto and one-one criterion (3 marks)

**Source:** CHSE Odisha official Mathematics Question Bank, One Mark Questions, Q13; written-response expansion.

Let $f:\mathbb R^+\to A$ be defined by $f(x)=9x^2+6x-5$. Find $A$ so that $f$ is bijective.

**Solution**

For $x>0$, $f'(x)=18x+6>0$, so $f$ is strictly increasing and one-one. Also
$
\lim_{x\to0^+}f(x)=-5,\qquad \lim_{x\to\infty}f(x)=\infty.
$
The value $-5$ is not attained. Thus the range is $(-5,\infty)$, and the required codomain is $\boxed{A=(-5,\infty)}$.

### Q27 — Relations that are not functions (2 marks)

**Source:** CHSE Odisha official Mathematics Question Bank, One Mark Questions, Q23; expanded with a counting solution.

If $|A|=3$ and $|B|=2$, find the number of relations from $A$ to $B$ that are not functions.

**Solution**

There are $2^{|A||B|}=2^6=64$ relations from A to B. The number of functions is $|B|^{|A|}=2^3=8$. Therefore the number of relations that are not functions is
$\boxed{64-8=56}$.

### Q28 — Absolute-value function with a changed codomain (2 marks)

**Source:** Original CHSE-pattern practice — not a PYQ.

For $f:\mathbb R\to[0,\infty)$ defined by $f(x)=|x|$, determine whether it is injective and surjective.

**Solution**

It is not injective because $f(1)=f(-1)=1$ with $1\ne-1$. It is surjective onto $[0,\infty)$ because for every $y\ge0$, choosing $x=y$ gives $f(x)=y$.

### Q29 — Prove bijectivity (5 marks)

**Source:** Original CHSE-pattern practice; based on the official M1 one-one/onto scope.

Let $f:\mathbb R\to\mathbb R$ be defined by $f(x)=5x-7$. Prove that $f$ is bijective and find its inverse.

**Solution**

If $f(a)=f(b)$, then $5a-7=5b-7$, so $a=b$. Hence $f$ is one-one.

For any $y\in\mathbb R$, choose $x=(y+7)/5\in\mathbb R$. Then $f(x)=5[(y+7)/5]-7=y$, so $f$ is onto.

Solving $y=5x-7$ for $x$ gives
$
\boxed{f^{-1}(y)=\frac{y+7}{5}}.
$

### Q30 — Prove a nonlinear function bijective (5 marks)

**Source:** Original CHSE-pattern practice — not a PYQ.

Let $f:\mathbb R\to\mathbb R$ be defined by $f(x)=x^3+x$. Prove that $f$ is bijective.

**Solution**

If $a>b$, then
$f(a)-f(b)=a^3-b^3+a-b=(a-b)(a^2+ab+b^2+1)>0$.
Thus $f$ is strictly increasing and hence injective.

Also, $f$ is continuous and
$\lim_{x\to-\infty}f(x)=-\infty$, while
$\lim_{x\to\infty}f(x)=\infty$.
By the intermediate value theorem, its range is all of $\mathbb R$. Hence $f$ is surjective and therefore bijective.

## Source and scope audit

- **Elements of Mathematics:** Q01 (Exercise 1(a), Q1), Q02 (Q6), Q03 (Q2), Q05 (Q3), Q07 (Q4), Q17 (Q5), Q20 (Exercise 1(b), Q3), Q21 (Q4), Q22 (Q1), Q23 (Q2) and Q25 (Q6). Each numbered textbook exercise problem is counted once; all its subparts are grouped under the same question heading. Exercise 1(b) printed pp. 24–25 correspond to PDF pp. 33–34.
- **Official CHSE Odisha Mathematics Question Bank:** Q05, Q08–Q10, Q16 and Q18. The question-bank source contains short-answer prompts; the written-response versions above expand the required reasoning without claiming a historical Board year.
- **Odisha Government CHSE Mathematics Workbook-cum-Question Bank (2022):** Q04, Q06, Q12–Q14, Q19, Q27–Q28. Items from the workbook's composition, even/odd-function and binary-operation sections are deliberately excluded because they are outside the current CHSE M1 Board scope.
- **Original CHSE-pattern practice — not PYQs:** Q11, Q15, Q24, Q29–Q30. These fill coverage gaps and are labelled transparently.
- The 30 questions are distinct; shared subparts are not counted separately. No official mark allocation is claimed for the practice labels.
