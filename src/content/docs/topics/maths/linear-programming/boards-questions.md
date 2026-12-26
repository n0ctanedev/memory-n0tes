---
title: "Linear Programming — Boards Questions"
description: "Exactly 30 source-led CHSE Odisha written-response questions with fully worked formulations and graphical solutions."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Linear Programming — Boards Questions

## Quick navigation

[2 Marks](#2-marks) · [3 Marks](#3-marks) · [5 Marks](#5-marks)

**30 questions exactly · 17 Elements of Mathematics textbook questions + 8 official CHSE Question Bank questions + 5 Government of Odisha workbook questions.**

*Question sources and exact locators are listed in the Resources page. Mark groups below indicate suggested answer depth only; they are not official CHSE mark allocations unless a question is individually verified against an actual annual Board paper.*

## 2 Marks

### 1 - Formulate the two-model television stock problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(a), Q1 · suggested 2-mark depth**

A merchant sells two models of television, X and Y, at ₹25,000 and ₹50,000 per set respectively. The profit is ₹1,500 on X and ₹2,000 on Y. Monthly sales cannot exceed 20 sets, and the investment cannot exceed ₹6,00,000. Formulate the LPP for maximum profit.

**Solution**

Let $x$ be the number of X-model sets and $y$ the number of Y-model sets.

The monthly sales limit gives $x+y\le20$.

The investment limit gives $25000x+50000y\le600000$, or $x+2y\le24$ after division by $25000$.

The profit function is $Z=1500x+2000y$.

$
\boxed{\begin{aligned}
\text{Maximize }&Z=1500x+2000y\\
\text{subject to }&x+y\le20,\\
&x+2y\le24,\\
&x,y\ge0.
\end{aligned}}
$

### 2 - Find the feasible region between two parallel boundaries

**Official CHSE Odisha Question Bank · Linear Programming, Q2 (PDF p.19) · suggested 2-mark depth**

Find the feasible region for

$
2y-x\ge0,\qquad 6y-3x\le21,\qquad x\ge0,\ y\ge0.
$

**Solution**

Divide the second inequality by $3$:

$
2y-x\le7.
$

The first inequality gives $2y-x\ge0$. Combining them:

$
0\le2y-x\le7.
$

Equivalently,

$
\boxed{\frac{x}{2}\le y\le\frac{x}{2}+\frac72,\qquad x\ge0.}
$

The region lies in the first quadrant between the parallel lines $y=x/2$ and $y=x/2+7/2$. It extends indefinitely to the right, so the feasible region is **unbounded**.

### 3 - Find the feasible region under three restrictions

**Official CHSE Odisha Question Bank · Linear Programming, Q7 (PDF p.20) · suggested 2-mark depth**

Find the feasible region satisfying

$
-x+y\ge-1,\qquad x+y\le6,\qquad y\le5,\qquad x,y\ge0.
$

**Solution**

Rewrite the first constraint as $y\ge x-1$. The other two upper boundaries are $y=6-x$ and $y=5$.

The feasible region is in the first quadrant, above $y=x-1$ and below both $y=6-x$ and $y=5$.

The corner points, obtained from the boundary intersections, are

$
\boxed{(0,0),\ (1,0),\ \left(\frac72,\frac52\right),\ (1,5),\ (0,5).}
$

The region is non-empty and bounded.

### 4 - State the general form and components of an LPP

**Official CHSE Odisha Question Bank · Linear Programming, Q9 (PDF p.20) · suggested 2-mark depth**

Write the general form of a linear programming problem and name its components.

**Answer**

For $n$ decision variables $x_1,x_2,\ldots,x_n$, a general objective function is

$
\boxed{Z=c_1x_1+c_2x_2+\cdots+c_nx_n}
$

to be maximized or minimized, subject to linear constraints such as

$
\boxed{a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n\le,\ge\text{ or }=b_i}
$

together with any stated sign restrictions, commonly $x_j\ge0$.

The components are: **decision variables**, **objective function**, **constraints**, and **non-negativity/sign restrictions**. The common set satisfying all restrictions is the feasible region.

## 3 Marks

### 1 - Formulate the two-product factory resource problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(a), Q3 · suggested 3-mark depth**

A factory makes two products using three resources A, B and C. The available quantities are 20, 12 and 16 units respectively. One unit of the first product uses 2, 2 and 4 units of A, B and C; one unit of the second uses 4, 2 and 0 units. Their respective profits are ₹20 and ₹30. Formulate the LPP for maximum profit.

**Solution**

Let $x$ and $y$ be the numbers of units of the first and second products.

Resource A: $2x+4y\le20$.

Resource B: $2x+2y\le12$.

Resource C: $4x\le16$.

The profit is $Z=20x+30y$. Thus

$
\boxed{\begin{aligned}
\text{Maximize }&Z=20x+30y\\
\text{subject to }&2x+4y\le20,\\
&2x+2y\le12,\\
&4x\le16,\\
&x,y\ge0.
\end{aligned}}
$

### 2 - Formulate the tomato sauce and jelly production problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(a), Q5 · suggested 3-mark depth**

An agro-based company produces tomato sauce and tomato jelly. Per unit, sauce and jelly require respectively 3 and 2 man-hours, 1 and 2.5 machine-hours, and 1 and 1.2 units of raw material. The available quantities are 10 man-hours, 7.5 machine-hours and 4.2 units of raw material. The profits are ₹2 per unit of sauce and ₹4 per unit of jelly. Formulate the LPP.

**Solution**

Let $x$ be units of sauce and $y$ units of jelly.

The three resource limits are

$
3x+2y\le10,
$

$
x+2.5y\le7.5,
$

$
x+1.2y\le4.2.
$

The profit function is $Z=2x+4y$. Therefore,

$
\boxed{\begin{aligned}
\text{Maximize }&Z=2x+4y\\
\text{subject to }&3x+2y\le10,\\
&x+2.5y\le7.5,\\
&x+1.2y\le4.2,\\
&x,y\ge0.
\end{aligned}}
$

### 3 - Formulate the two-crop land-allocation problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(a), Q6 · suggested 3-mark depth**

A farmer has 5 acres of land for crops X and Y. Crop X and crop Y require 4 and 2 cartloads of manure per acre respectively; at most 18 cartloads are available. Other expenses are ₹200 and ₹500 per acre, while the stated profit rates are ₹1,000 and ₹800 per acre. Formulate the land-allocation LPP.

**Solution**

Let $x$ and $y$ be acres allocated to crops X and Y.

The land and manure constraints are

$
x+y\le5,\qquad4x+2y\le18.
$

The wording lists “profit rates” as well as separate “other expenses” without clarifying whether the rates are before or after those expenses. On the reading that the listed expenses must still be deducted, the net contributions are ₹800 and ₹300 per acre. The corresponding model is

$
\boxed{\begin{aligned}
\text{Maximize }&Z=800x+300y\\
\text{subject to }&x+y\le5,\\
&4x+2y\le18,\\
&x,y\ge0.
\end{aligned}}
$

If ₹1,000 and ₹800 already mean net profit after all expenses, the objective instead is $Z=1000x+800y$. The source does not resolve that wording ambiguity; the constraint model is unchanged.

### 4 - Formulate the two-food vitamin mixture problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(a), Q8 · suggested 3-mark depth**

Two foods X and Y are mixed to supply at least 10 units of vitamin A, 12 units of vitamin B and 8 units of vitamin C. One kilogram of X supplies 1, 2 and 3 units respectively; one kilogram of Y supplies 2, 2 and 1 units. Their costs are ₹16 and ₹20 per kilogram. Formulate the minimum-cost LPP.

**Solution**

Let $x$ and $y$ be kilograms of foods X and Y.

The vitamin requirements give

$
x+2y\ge10,\qquad2x+2y\ge12,\qquad3x+y\ge8.
$

The total cost is $Z=16x+20y$. Hence

$
\boxed{\begin{aligned}
\text{Minimize }&Z=16x+20y\\
\text{subject to }&x+2y\ge10,\\
&2x+2y\ge12,\\
&3x+y\ge8,\\
&x,y\ge0.
\end{aligned}}
$

### 5 - Formulate the special-purpose coin composition problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(a), Q9 · suggested 3-mark depth**

A 10-gram special-purpose coin uses metals M1 and M2 and a mixture of other metals M3. Their costs are ₹500, ₹800 and ₹50 per gram respectively. A coin may contain at most 7 grams of M1, at least 3 grams of M2, and the amount of M3 is maintained at 25% of M1. Formulate the minimum-cost LPP.

**Solution**

Let $x$ and $y$ be grams of M1 and M2. Then M3 is $0.25x$ grams.

The weight equation is

$
x+y+0.25x=10\quad\Rightarrow\quad1.25x+y=10.
$

The other restrictions are $x\le7$, $y\ge3$, and $x,y\ge0$.

The total cost is

$
500x+800y+50(0.25x)=512.5x+800y.
$

Therefore,

$
\boxed{\begin{aligned}
\text{Minimize }&Z=512.5x+800y\\
\text{subject to }&1.25x+y=10,\\
&x\le7,\quad y\ge3,\\
&x,y\ge0.
\end{aligned}}
$

### 6 - Formulate the two-food minimum-cost vitamin diet

**Official CHSE Odisha Question Bank · Linear Programming, Q5 (PDF p.19) · suggested 3-mark depth**

A diet must contain at least 4,000 units of vitamins, 50 units of minerals and 1,400 calories. Foods A and B cost ₹4 and ₹3 per unit. One unit of A supplies 200 vitamin units, 1 mineral unit and 40 calories; one unit of B supplies 100 vitamin units, 2 mineral units and 40 calories. Formulate the minimum-cost LPP.

**Solution**

Let $x$ and $y$ be units of foods A and B.

Vitamin requirement:

$
200x+100y\ge4000\quad\Rightarrow\quad2x+y\ge40.
$

Mineral requirement:

$
x+2y\ge50.
$

Calorie requirement:

$
40x+40y\ge1400\quad\Rightarrow\quad x+y\ge35.
$

The total cost is $Z=4x+3y$. Thus

$
\boxed{\begin{aligned}
\text{Minimize }&Z=4x+3y\\
\text{subject to }&2x+y\ge40,\\
&x+2y\ge50,\\
&x+y\ge35,\\
&x,y\ge0.
\end{aligned}}
$

## 5 Marks

### 1 - Solve the one-resource maximization problem graphically

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q1 · suggested 5-mark depth**

Maximize $Z=5x_1+6x_2$ subject to

$
2x_1+3x_2\le6,\qquad x_1,x_2\ge0.
$

**Solution**

The boundary line $2x_1+3x_2=6$ has intercepts $(3,0)$ and $(0,2)$. The feasible region is the triangle in the first quadrant bounded by this line and the coordinate axes.

The vertices are $(0,0)$, $(3,0)$ and $(0,2)$.

| Vertex | $Z=5x_1+6x_2$ |
|---|---:|
| $(0,0)$ | $0$ |
| $(3,0)$ | $15$ |
| $(0,2)$ | $12$ |

The largest value is $15$.

$
\boxed{Z_{\max}=15\text{ at }(x_1,x_2)=(3,0)}
$

### 2 - Solve the minimum problem with one lower-bound constraint

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q2 · suggested 5-mark depth**

Minimize $Z=6x_1+7x_2$ subject to

$
x_1+2x_2\ge4,\qquad x_1,x_2\ge0.
$

**Solution**

The boundary line $x_1+2x_2=4$ meets the axes at $(4,0)$ and $(0,2)$. The feasible region is on or above this line in the first quadrant and is unbounded.

The objective values at the boundary vertices are

| Vertex | $Z=6x_1+7x_2$ |
|---|---:|
| $(4,0)$ | $24$ |
| $(0,2)$ | $14$ |

Moving farther into the feasible region increases the positive objective coefficients' contribution. The least value is $14$.

$
\boxed{Z_{\min}=14\text{ at }(x_1,x_2)=(0,2)}
$

### 3 - Solve a maximization problem with two resource limits

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q3 · suggested 5-mark depth**

Maximize $Z=20x_1+40x_2$ subject to

$
x_1+x_2\le1,\qquad6x_1+2x_2\le3,\qquad x_1,x_2\ge0.
$

**Solution**

The boundary equations are $x_1+x_2=1$ and $3x_1+x_2=3/2$.

Their intersection is

$
\begin{aligned}
x_1+x_2&=1,\quad3x_1+x_2=\frac32,\\
&\Rightarrow (x_1,x_2)=\left(\frac14,\frac34\right).
\end{aligned}
$

The feasible vertices are $(0,0)$, $(0,1)$, $(1/2,0)$ and $(1/4,3/4)$.

| Vertex | $Z=20x_1+40x_2$ |
|---|---:|
| $(0,0)$ | $0$ |
| $(0,1)$ | $40$ |
| $(1/2,0)$ | $10$ |
| $(1/4,3/4)$ | $35$ |

Therefore,

$
\boxed{Z_{\max}=40\text{ at }(x_1,x_2)=(0,1)}
$

### 4 - Solve a three-constraint minimization problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q4 · suggested 5-mark depth**

Minimize $Z=30x_1+45x_2$ subject to

$
2x_1+6x_2\ge4,\qquad5x_1+2x_2\ge5,\qquad x_1,x_2\ge0.
$

**Solution**

The boundary equations are

$
x_1+3x_2=2,\qquad5x_1+2x_2=5.
$

Solving them gives

$
x_2=\frac5{13},\qquad x_1=\frac{11}{13}.
$

The feasible corner points are $(0,5/2)$, $(2,0)$ and $(11/13,5/13)$.

| Vertex | $Z=30x_1+45x_2$ |
|---|---:|
| $(0,5/2)$ | $225/2$ |
| $(2,0)$ | $60$ |
| $(11/13,5/13)$ | $555/13$ |

Since $555/13$ is the least value,

$
\boxed{Z_{\min}=\frac{555}{13}\text{ at }\left(\frac{11}{13},\frac5{13}\right)}
$

### 5 - Solve the maximization problem with three upper bounds

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q5 · suggested 5-mark depth**

Maximize $Z=3x_1+2x_2$ subject to

$
-2x_1+x_2\le1,\quad x_1\le2,\quad x_1+x_2\le3,\quad x_1,x_2\ge0.
$

**Solution**

The boundary intersections that form the feasible polygon give the vertices

$
(0,0),\ (0,1),\ \left(\frac23,\frac73\right),\ (2,1),\ (2,0).
$

Evaluate the objective:

| Vertex | $Z=3x_1+2x_2$ |
|---|---:|
| $(0,0)$ | $0$ |
| $(0,1)$ | $2$ |
| $(2/3,7/3)$ | $20/3$ |
| $(2,1)$ | $8$ |
| $(2,0)$ | $6$ |

Hence,

$
\boxed{Z_{\max}=8\text{ at }(x_1,x_2)=(2,1)}
$

### 6 - Solve a maximization problem with a lower-bound resource constraint

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q6 · suggested 5-mark depth**

Maximize $Z=50x_1+60x_2$ subject to

$
x_1+x_2\le5,\qquad x_1+2x_2\ge4,\qquad x_1,x_2\ge0.
$

**Solution**

The two boundary lines meet the coordinate axes at the relevant points. Their feasible intersection with the first quadrant has vertices

$
(0,2),\ (0,5),\ (4,0),\ (5,0).
$

| Vertex | $Z=50x_1+60x_2$ |
|---|---:|
| $(0,2)$ | $120$ |
| $(0,5)$ | $300$ |
| $(4,0)$ | $200$ |
| $(5,0)$ | $250$ |

The maximum is $300$ at $(0,5)$.

$
\boxed{Z_{\max}=300\text{ at }(x_1,x_2)=(0,5)}
$

### 7 - Solve a three-constraint graphical maximization problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q7 · suggested 5-mark depth**

Maximize $Z=5x_1+7x_2$ subject to

$
x_1+x_2\le4,\quad5x_1+8x_2\le30,\quad10x_1+7x_2\le35,\quad x_1,x_2\ge0.
$

**Solution**

The feasible corner points are found from the axes and pairwise intersections of the three boundary lines:

$
\begin{gathered}
(0,0),\quad\left(0,\frac{15}{4}\right),\\
\left(\frac23,\frac{10}{3}\right),\quad
\left(\frac73,\frac53\right),\\
\left(\frac72,0\right).
\end{gathered}
$

| Vertex | $Z=5x_1+7x_2$ |
|---|---:|
| $(0,0)$ | $0$ |
| $(0,15/4)$ | $105/4$ |
| $(2/3,10/3)$ | $80/3$ |
| $(7/3,5/3)$ | $70/3$ |
| $(7/2,0)$ | $35/2$ |

The largest value is $80/3$.

$
\boxed{Z_{\max}=\frac{80}{3}\text{ at }\left(\frac23,\frac{10}{3}\right)}
$

### 8 - Identify multiple optimal points on an edge

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q8 · suggested 5-mark depth**

Maximize $Z=14x_1-4x_2$ subject to

$
x_1+12x_2\le65,\quad7x_1-2x_2\le25,\quad2x_1+3x_2\ge10,\quad x_1,x_2\ge0.
$

Also give two other points that maximize $Z$.

**Solution**

The feasible corner points are

$
\begin{gathered}
\left(0,\frac{10}{3}\right),\quad
\left(0,\frac{65}{12}\right),\\
\left(\frac{19}{5},\frac45\right),\quad(5,5).
\end{gathered}
$

| Vertex | $Z=14x_1-4x_2$ |
|---|---:|
| $(0,10/3)$ | $-40/3$ |
| $(0,65/12)$ | $-65/3$ |
| $(19/5,4/5)$ | $50$ |
| $(5,5)$ | $50$ |

The two adjacent corners $(19/5,4/5)$ and $(5,5)$ give the same maximum. Every point on the edge segment joining them is also optimal. For example, two other optimal points are

$
\begin{gathered}
\left(\frac{22}{5},\frac{29}{10}\right)\quad\text{and}\\
\left(\frac{47}{10},\frac{79}{20}\right).
\end{gathered}
$

Both lie on the segment and give $Z=50$.

$
\boxed{\begin{gathered}
Z_{\max}=50\text{ at every point on the segment joining}\\
\left(\frac{19}{5},\frac45\right)\text{ and }(5,5)
\end{gathered}}
$

### 9 - Reduce a three-variable model to two variables and solve it

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q9 · suggested 5-mark depth**

Maximize $Z=10x_1+12x_2+8x_3$ subject to

$
\begin{aligned}
x_1+2x_2&\le30,\quad5x_1-7x_3\ge12,\\
x_1+x_2+x_3&=20,\quad x_1,x_2,x_3\ge0.
\end{aligned}
$

The textbook hint asks that $x_3$ be eliminated. **Source clarification:** the printed exercise lists only $x_1,x_2\ge0$ on its final sign line. Because $x_3$ is the quantity of a third product, this worked formulation makes the natural non-negativity condition $x_3\ge0$ explicit; without that interpretation, the additional restriction $x+y\le20$ would not follow from the printed line.

**Solution**

From the equality constraint,

$
x_3=20-x_1-x_2.
$

Put $x=x_1$ and $y=x_2$. The non-negativity of $x_3$ gives $x+y\le20$.

The second inequality becomes

$
\begin{aligned}
5x-7(20-x-y)&\ge12\\
&\Rightarrow12x+7y\ge152.
\end{aligned}
$

The first constraint is $x+2y\le30$.

The objective becomes

$
Z=10x+12y+8(20-x-y)=160+2x+4y.
$

Thus the equivalent two-variable LPP is

$
\boxed{\begin{aligned}
\text{Maximize }&Z=160+2x+4y\\
\text{subject to }&x+2y\le30,\\
&12x+7y\ge152,\\
&x+y\le20,\\
&x,y\ge0.
\end{aligned}}
$

The feasible vertices are

$
\begin{gathered}
\left(\frac{94}{17},\frac{208}{17}\right),\quad(10,10),\\
\left(\frac{38}{3},0\right),\quad(20,0).
\end{gathered}
$

The objective values are respectively $220$, $220$, $556/3$ and $200$. The maximum value $220$ is attained at both adjacent vertices where $x+2y=30$; it is attained along the whole segment joining them.

$
\boxed{Z_{\max}=220}
$

### 10 - Solve a three-constraint minimization problem

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q10 · suggested 5-mark depth**

Minimize $Z=20x_1+10x_2$ subject to

$
\begin{aligned}
x_1+2x_2&\le40,\quad3x_1+x_2\ge30,\\
4x_1+3x_2&\ge60,\quad x_1,x_2\ge0.
\end{aligned}
$

**Solution**

Solving the boundary pairs gives the feasible corner points

$
\begin{gathered}
(4,18),\quad(6,12),\quad(12,14),\\
(15,0),\quad(40,0).
\end{gathered}
$

The intersection $(12,14)$ comes from $x_1+2x_2=40$ and $4x_1+3x_2=60$; it satisfies the remaining inequality $3x_1+x_2\ge30$.

| Vertex | $Z=20x_1+10x_2$ |
|---|---:|
| $(4,18)$ | $260$ |
| $(6,12)$ | $240$ |
| $(12,14)$ | $380$ |
| $(15,0)$ | $300$ |
| $(40,0)$ | $800$ |

The smallest value is $240$ at $(6,12)$.

$
\boxed{Z_{\min}=240\text{ at }(x_1,x_2)=(6,12)}
$

### 11 - Solve the maximization problem with a lower-bound constraint

**Practice · Elements of Mathematics, Class XII, Exercise 3(b), Q11 · suggested 5-mark depth**

Maximize $Z=4x_1+3x_2$ subject to

$
\begin{aligned}
x_1+x_2&\le50,\quad x_1+2x_2\le80,\\
2x_1+x_2&\ge20,\quad x_1,x_2\ge0.
\end{aligned}
$

**Solution**

The feasible corner points are

$
(0,20),\quad(0,40),\quad(10,0),\quad(20,30),\quad(50,0).
$

| Vertex | $Z=4x_1+3x_2$ |
|---|---:|
| $(0,20)$ | $60$ |
| $(0,40)$ | $120$ |
| $(10,0)$ | $40$ |
| $(20,30)$ | $170$ |
| $(50,0)$ | $200$ |

Therefore,

$
\boxed{Z_{\max}=200\text{ at }(x_1,x_2)=(50,0)}
$

### 12 - Solve the one-resource official CHSE maximization problem

**Official CHSE Odisha Question Bank · Linear Programming, Q1 (PDF p.19) · suggested 5-mark depth**

Maximize $Z=20x+30y$ subject to

$
3x+5y\le15,\qquad x,y\ge0.
$

**Solution**

The boundary line has intercepts $(5,0)$ and $(0,3)$. Together with the origin, these are the feasible corner points.

| Vertex | $Z=20x+30y$ |
|---|---:|
| $(0,0)$ | $0$ |
| $(5,0)$ | $100$ |
| $(0,3)$ | $90$ |

Hence,

$
\boxed{Z_{\max}=100\text{ at }(5,0)}
$

### 13 - Check feasibility of two candidate solutions

**Official CHSE Odisha Question Bank · Linear Programming, Q4 (PDF p.19) · suggested 5-mark depth**

Consider the LPP

$
\text{Maximize }Z=3x+5y
$

subject to

$
\begin{aligned}
5x+3y&\le30,\quad x+2y\le12,\\
2x+5y&\le20,\quad x,y\ge0.
\end{aligned}
$

Test whether $(2,3)$ and $(-3,4)$ are feasible solutions.

**Solution**

A point is feasible only if it satisfies **all** inequalities, including $x,y\ge0$.

For $(2,3)$:

$
5(2)+3(3)=19\le30,
$

$
2+2(3)=8\le12,
$

$
2(2)+5(3)=19\le20.
$

Both coordinates are non-negative, so $(2,3)$ is feasible.

For $(-3,4)$, the restriction $x\ge0$ is violated because $-3<0$. Therefore $(-3,4)$ is infeasible.

$
\boxed{(2,3)\text{ is feasible; }(-3,4)\text{ is infeasible.}}
$

### 14 - Solve the official CHSE minimum-cost problem

**Official CHSE Odisha Question Bank · Linear Programming, Q6 (PDF p.19) · suggested 5-mark depth**

Minimize $Z=4x+3y$ subject to

$
2x+5y\ge10,\qquad x,y\ge0.
$

**Solution**

The boundary line $2x+5y=10$ meets the axes at $(5,0)$ and $(0,2)$. The feasible region lies above the line in the first quadrant.

| Boundary corner | $Z=4x+3y$ |
|---|---:|
| $(5,0)$ | $20$ |
| $(0,2)$ | $6$ |

The objective increases as the point moves further in the positive coordinate directions. Hence the minimum is $6$.

$
\boxed{Z_{\min}=6\text{ at }(0,2)}
$

### 15 - Solve the official CHSE minimum-cost LPP

**Official CHSE Odisha Question Bank · Linear Programming, Group C, Q2 · PDF p.26 · suggested 5-mark depth**

Minimize $Z=6x+9y$ subject to

$
\begin{aligned}
x+12y&\le65,\\
7x-2y&\le25,\\
2x+3y&\ge10,\\
x,y&\ge0.
\end{aligned}
$

**Solution**

Find the intersections of the boundary lines.

From $2x+3y=10$ and $7x-2y=25$:

$
\begin{aligned}
4x+6y&=20,\\
21x-6y&=75,\\
25x&=95,
\end{aligned}
$
so $x=19/5$ and $y=4/5$.

The $y$-axis intersections relevant to the feasible region are obtained by setting $x=0$:

- $2x+3y=10$ gives $(0,10/3)$.
- $x+12y=65$ gives $(0,65/12)$.

The intersection of $x+12y=65$ and $7x-2y=25$ is $(5,5)$. It satisfies the remaining inequality, so the feasible vertices are

$
\begin{gathered}
\left(0,\frac{10}{3}\right),\quad
\left(0,\frac{65}{12}\right),\\
\left(\frac{19}{5},\frac45\right),\quad(5,5).
\end{gathered}
$

Evaluate the objective at each vertex:

| Vertex | $Z=6x+9y$ |
|---|---:|
| $(0,10/3)$ | $30$ |
| $(0,65/12)$ | $195/4$ |
| $(19/5,4/5)$ | $30$ |
| $(5,5)$ | $75$ |

The minimum value $30$ occurs at both $(0,10/3)$ and $(19/5,4/5)$. Since these endpoints lie on the same feasible boundary segment $2x+3y=10$ and the objective is linear, every point on the segment joining them is also optimal.

$
\boxed{\begin{gathered}
Z_{\min}=30\text{ on the segment joining}\\
\left(0,\frac{10}{3}\right)\text{ and }
\left(\frac{19}{5},\frac45\right)
\end{gathered}}
$

### 16 - Formulate and solve the furniture dealer's profit problem

**Government of Odisha, SCSTRTI Class XII Mathematics Workbook (2022) · Chapter 3, Group C, Long Q1 · suggested 5-mark depth**

A furniture dealer has ₹50,000 to invest and storage for at most 60 items. A table costs ₹2,500 and a chair costs ₹500. Profit is ₹250 per table and ₹75 per chair. Formulate the LPP and determine the quantities that maximize profit.

**Solution**

Let $x$ be tables and $y$ be chairs.

Budget:

$
2500x+500y\le50000\Rightarrow5x+y\le100.
$

Storage:

$
x+y\le60.
$

The objective is to maximize $Z=250x+75y$ with $x,y\ge0$.

The feasible vertices are $(0,0)$, $(20,0)$, $(10,50)$ and $(0,60)$.

| Vertex | $Z=250x+75y$ |
|---|---:|
| $(0,0)$ | ₹0 |
| $(20,0)$ | ₹5,000 |
| $(10,50)$ | ₹6,250 |
| $(0,60)$ | ₹4,500 |

Therefore,

$
\boxed{Z_{\max}=6250\text{ rupees at }(x,y)=(10,50)}
$

The dealer should buy 10 tables and 50 chairs.

### 17 - Formulate and solve the two-cake production problem

**Government of Odisha, SCSTRTI Class XII Mathematics Workbook (2022) · Chapter 3, Group C, Long Q2 · suggested 5-mark depth**

One kind of cake requires 200 g of flour and 25 g of fat. A second kind requires 100 g of flour and 50 g of fat. There are 5 kg of flour and 1 kg of fat. Formulate the LPP and find the maximum number of cakes.

**Solution**

Let $x$ and $y$ be the numbers of the first and second kinds of cake.

Convert the available quantities to grams: 5 kg flour = 5,000 g and 1 kg fat = 1,000 g.

Flour:

$
200x+100y\le5000\Rightarrow2x+y\le50.
$

Fat:

$
25x+50y\le1000\Rightarrow x+2y\le40.
$

Maximize $Z=x+y$, subject to $x,y\ge0$.

The corner points are $(0,0)$, $(25,0)$, $(20,10)$ and $(0,20)$.

| Vertex | $Z=x+y$ |
|---|---:|
| $(0,0)$ | $0$ |
| $(25,0)$ | $25$ |
| $(20,10)$ | $30$ |
| $(0,20)$ | $20$ |

Thus,

$
\boxed{Z_{\max}=30\text{ cakes at }(x,y)=(20,10)}
$

The maximum production is 20 cakes of the first kind and 10 of the second kind.

### 18 - Solve the Government workbook two-constraint maximization problem

**Government of Odisha, SCSTRTI Class XII Mathematics Workbook (2022) · Chapter 3, Group C, Long Q3 · suggested 5-mark depth**

Maximize $Z=22x+18y$ subject to

$
x+y\le20,\qquad3x+2y\le48,\qquad x,y\ge0.
$

**Solution**

The boundary lines are $x+y=20$ and $3x+2y=48$.

Solving simultaneously:

$
\begin{aligned}
x+y&=20,\quad3x+2y=48\\
&\Rightarrow x=8,\ y=12.
\end{aligned}
$

The feasible vertices are $(0,0)$, $(16,0)$, $(8,12)$ and $(0,20)$.

| Vertex | $Z=22x+18y$ |
|---|---:|
| $(0,0)$ | $0$ |
| $(16,0)$ | $352$ |
| $(8,12)$ | $392$ |
| $(0,20)$ | $360$ |

The maximum is

$
\boxed{Z_{\max}=392\text{ at }(x,y)=(8,12)}
$

### 19 - Solve the Government workbook three-constraint minimization problem

**Government of Odisha, SCSTRTI Class XII Mathematics Workbook (2022) · Chapter 3, Group C, Long Q4 · suggested 5-mark depth**

Minimize $Z=20x_1+40x_2$ subject to

$
\begin{aligned}
36x_1+6x_2&\ge108,\\
3x_1+12x_2&\ge36,\\
2x_1+x_2&\ge10,\\
x_1,x_2&\ge0.
\end{aligned}
$

**Solution**

The boundary equations are

$
6x_1+x_2=18,\quad x_1+4x_2=12,\quad2x_1+x_2=10.
$

Their feasible corner points are $(0,18)$, $(2,6)$, $(4,2)$ and $(12,0)$.

| Vertex | $Z=20x_1+40x_2$ |
|---|---:|
| $(0,18)$ | $720$ |
| $(2,6)$ | $280$ |
| $(4,2)$ | $160$ |
| $(12,0)$ | $240$ |

Therefore,

$
\boxed{Z_{\min}=160\text{ at }(x_1,x_2)=(4,2)}
$

### 20 - Solve the Government workbook mixed-constraint maximization problem

**Government of Odisha, SCSTRTI Class XII Mathematics Workbook (2022) · Chapter 3, Group C, Long Q6 · suggested 5-mark depth**

Maximize $Z=2x+10y$ subject to

$
x+2y\le40,\qquad3x+y\ge30,\qquad x,y\ge0.
$

**Solution**

The boundary lines are

$
x+2y=40,\qquad3x+y=30.
$

Their intersection is obtained by solving the simultaneous equations. From the second equation, $y=30-3x$. Substitute into the first:

$
\begin{aligned}
x+2(30-3x)&=40\\
&\Rightarrow -5x=-20\\
&\Rightarrow x=4,\quad y=18.
\end{aligned}
$

Find the feasible axis endpoints:

- On the $x$-axis ($y=0$), the constraints give $10\le x\le40$, so the endpoints are $(10,0)$ and $(40,0)$.
- On the $y$-axis ($x=0$), the constraints require $y\le20$ and $y\ge30$, which cannot both hold. There is no feasible vertex on the positive $y$-axis.

The feasible vertices are $(10,0)$, $(40,0)$ and $(4,18)$.

| Vertex | $Z=2x+10y$ |
|---|---:|
| $(10,0)$ | $20$ |
| $(40,0)$ | $80$ |
| $(4,18)$ | $188$ |

Therefore,

$
\boxed{Z_{\max}=188\text{ at }(x,y)=(4,18)}
$

