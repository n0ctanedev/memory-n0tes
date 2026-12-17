---
title: "Probability — Boards Questions"
description: "Thirty-three direct Elements of Mathematics Class XII exercise questions and subparts with worked answers, aligned to the regular CHSE Probability syllabus."
sidebar:
  label: "Boards Questions"
  order: 6
---

# Probability — Boards Questions

## Quick navigation

- [Exercise 6(a) — Conditional probability, multiplication and independence](#exercise-6a-conditional-probability-multiplication-and-independence)
- [Exercise 6(b) — Sequential and repeated events](#exercise-6b-sequential-and-repeated-events)
- [Exercise 6(c) — Total probability and Bayes' theorem](#exercise-6c-total-probability-and-bayes-theorem)
- [Exercise 6(d) — Random variables and distributions](#exercise-6d-random-variables-and-distributions)

**Primary textbook:** [Elements of Mathematics, Class XII, Part 1 — Chapter 6: Probability (maintainer-supplied PDF)](https://github.com/Itzzakb/Books-pdf/blob/main/%2B2%202nd%20yr%20science/2nd%20Year_Math%20Part-1_Sc2_Math1.pdf), Odisha State Bureau of Textbook Preparation and Production, 2017 edition, ISBN 978-81-8005-397-9.

The question statements below are taken from the printed Elements exercises; original exercise and question numbers are retained. Worked solutions are supplied for revision. The regular CHSE Class XII Unit VI scope includes conditional probability, multiplication theorem, independent events, total probability, Bayes' theorem, random variables, probability distributions and the mean of a random variable. Q31–Q33 add direct Exercise 6(d) items for these topics. The variance subpart of Exercise 6(d) Q2 is omitted because variance is not listed in CHSE Unit VI.

## Exercise 6(a): Conditional probability, multiplication and independence

### Q01 — Elements, Exercise 6(a), Question 1

Two balls are drawn from a bag containing 5 white and 7 black balls. Find the probability of selecting 2 white balls if

(i) the first ball is replaced before drawing the second.

(ii) the first ball is not replaced before drawing the second.

**Answer**

(i) With replacement, both draws have probability $5/12$ of being white:

$\boxed{P(WW)=\frac{5}{12}\times\frac{5}{12}=\frac{25}{144}}$.

(ii) Without replacement, one white ball is removed after the first draw:

$\boxed{P(WW)=\frac{5}{12}\times\frac{4}{11}=\frac{5}{33}}$.

### Q02 — Elements, Exercise 6(a), Question 2

Two cards are drawn from a pack of 52 cards; find the probability that

(i) they are of different suits.

(ii) they are of different denominations.

**Answer**

(i) After the first card, 39 of the remaining 51 cards have a different suit:

$\boxed{\frac{39}{51}=\frac{13}{17}}$.

(ii) Four cards have the first card's denomination, leaving 48 suitable cards:

$\boxed{\frac{48}{51}=\frac{16}{17}}$.

### Q03 — Elements, Exercise 6(a), Question 3

Do both parts of problem 2 if 3 cards drawn at random.

**Answer**

(i) All three suits must be different. After the first card, there are 39 choices of a different suit and then 26 choices from the two unused suits:

$\boxed{\frac{39}{51}\times\frac{26}{50}=\frac{169}{425}}$.

(ii) All three denominations must be different. After the first card, 48 cards have a different denomination; after the second, 44 remain:

$\boxed{\frac{48}{51}\times\frac{44}{50}=\frac{352}{425}}$.

### Q04 — Elements, Exercise 6(a), Question 4

Do both parts of problem 2 if 4 cards are drawn at random.

**Answer**

(i) For four different suits, the successive numbers of choices are 39, 26 and 13:

$\boxed{\frac{39}{51}\times\frac{26}{50}\times\frac{13}{49}=\frac{2197}{20825}}$.

(ii) For four different denominations, the successive numbers of choices are 48, 44 and 40:

$\boxed{\frac{48}{51}\times\frac{44}{50}\times\frac{40}{49}=\frac{2816}{4165}}$.

### Q05 — Elements, Exercise 6(a), Question 5

A lot contains 15 items of which 5 are defective. If three items are drawn at random, find the probability that

(i) all three are defective.

(ii) none of the three is defective.

Do this problem directly.

**Answer**

(i) Three defective items are drawn without replacement:

$\boxed{\frac{5}{15}\times\frac{4}{14}\times\frac{3}{13}=\frac{2}{91}}$.

(ii) There are 10 non-defective items:

$\boxed{\frac{10}{15}\times\frac{9}{14}\times\frac{8}{13}=\frac{24}{91}}$.

### Q06 — Elements, Exercise 6(a), Question 6

A pair of dice is thrown. Find the probability of getting a sum of at least 9 if 5 appears on at least one of the dice.

**Answer**

Let $A$ be the event that the sum is at least 9 and $B$ the event that at least one die shows 5. There are $11$ ordered outcomes in $B$. The outcomes also in $A$ are $(4,5),(5,4),(5,5),(5,6),(6,5)$, so $n(A\cap B)=5$.

$\boxed{P(A\mid B)=\frac{5}{11}}$.

### Q07 — Elements, Exercise 6(a), Question 7

A pair of dice is thrown. If the two numbers appearing are different, find the probability that

(i) the sum of points is 8.

(ii) the sum of points exceeds 8.

(iii) 6 appears on one die.

**Answer**

With unequal numbers, the conditional sample space has $6\times5=30$ ordered outcomes.

(i) Sum 8: $(2,6),(3,5),(5,3),(6,2)$.

$\boxed{\frac{4}{30}=\frac{2}{15}}$.

(ii) Sum greater than 8 gives 8 ordered unequal outcomes.

$\boxed{\frac{8}{30}=\frac{4}{15}}$.

(iii) A 6 with a different number gives $5+5=10$ ordered outcomes.

$\boxed{\frac{10}{30}=\frac{1}{3}}$.

### Q08 — Elements, Exercise 6(a), Question 8

In a class 30% of the students fail in Mathematics, 20% of the students fail in English and 10% fail in both. A student is selected at random.

(i) If he has failed in English, what is the probability that he has failed in Mathematics?

(ii) If he has failed in Mathematics, what is the probability that he has failed in English?

(iii) What is the probability that he has failed in both?

**Answer**

Let $M$ and $E$ denote failure in Mathematics and English. Given $P(M)=0.30$, $P(E)=0.20$ and $P(M\cap E)=0.10$:

(i) $\boxed{P(M\mid E)=\frac{0.10}{0.20}=\frac12}$.

(ii) $\boxed{P(E\mid M)=\frac{0.10}{0.30}=\frac13}$.

(iii) $\boxed{P(M\cap E)=0.10=\frac{1}{10}}$.

### Q09 — Elements, Exercise 6(a), Question 9

If A, B are two events such that $P(A)=0.3$, $P(B)=0.4$, $P(A\cup B)=0.6$, find

(i) $P(A\mid B)$.

(ii) $P(B\mid A)$.

(iii) $P(A\mid B^{c})$.

(iv) $P(B\mid A^{c})$.

**Answer**

First,

$P(A\cap B)=P(A)+P(B)-P(A\cup B)=0.3+0.4-0.6=0.1$.

(i) $\boxed{P(A\mid B)=0.1/0.4=1/4}$.

(ii) $\boxed{P(B\mid A)=0.1/0.3=1/3}$.

(iii) $P(B^c)=0.6$ and $P(A\cap B^c)=0.3-0.1=0.2$:

$\boxed{P(A\mid B^c)=0.2/0.6=1/3}$.

(iv) $P(A^c)=0.7$ and $P(B\cap A^c)=0.4-0.1=0.3$:

$\boxed{P(B\mid A^c)=0.3/0.7=3/7}$.

### Q10 — Elements, Exercise 6(a), Question 10

If A, B are events such that $P(A)=0.6$, $P(B)=0.4$ and $P(A\cap B)=0.2$, then find

(i) $P(A\mid B)$.

(ii) $P(B\mid A)$.

(iii) $P(A\mid B^{c})$.

(iv) $P(B\mid A^{c})$.

**Answer**

(i) $\boxed{P(A\mid B)=0.2/0.4=1/2}$.

(ii) $\boxed{P(B\mid A)=0.2/0.6=1/3}$.

(iii) $P(A\cap B^c)=0.6-0.2=0.4$ and $P(B^c)=0.6$:

$\boxed{P(A\mid B^c)=0.4/0.6=2/3}$.

(iv) $P(B\cap A^c)=0.4-0.2=0.2$ and $P(A^c)=0.4$:

$\boxed{P(B\mid A^c)=0.2/0.4=1/2}$.

### Q11 — Elements, Exercise 6(a), Question 11

If A and B are independent events, show that

(i) $A^{c}$ and $B^{c}$ are independent,

(ii) A and $B^{c}$ are independent,

(iii) $A^{c}$ and B are independent.

**Answer**

Since A and B are independent, $P(A\cap B)=P(A)P(B)$.

(i)

$\begin{aligned}P(A^c\cap B^c)&=1-P(A\cup B)\\&=1-P(A)-P(B)+P(A)P(B)\\&=(1-P(A))(1-P(B))\\&=P(A^c)P(B^c).\end{aligned}$

(ii)

$\begin{aligned}P(A\cap B^c)&=P(A)-P(A\cap B)\\&=P(A)-P(A)P(B)\\&=P(A)P(B^c).\end{aligned}$

(iii)

$\begin{aligned}P(A^c\cap B)&=P(B)-P(A\cap B)\\&=P(B)-P(A)P(B)\\&=P(A^c)P(B).\end{aligned}$

Each intersection factors into the product of its marginal probabilities; all three pairs are independent.

### Q12 — Elements, Exercise 6(a), Question 12

Two different digits are selected at random from the digits 1 through 9.

(i) If the sum is even, what is the probability that 3 is one of the digits selected?

(ii) If the sum is odd, what is the probability that 3 is one of the digits selected?

(iii) If 3 is one of the digits selected, what is the probability that the sum is odd?

(iv) If 3 is one of the digits selected, what is the probability that the sum is even?

**Answer**

There are 5 odd and 4 even digits.

(i) Even-sum pairs: $\binom52+\binom42=16$. To include 3 and have an even sum, the other digit must be one of the 4 remaining odd digits:

$\boxed{\frac{4}{16}=\frac14}$.

(ii) Odd-sum pairs: $5\times4=20$. With 3 selected, the other digit must be even; there are 4 choices:

$\boxed{\frac{4}{20}=\frac15}$.

(iii) Given that 3 is selected, 8 other digits are possible. An odd sum requires one of the 4 even digits:

$\boxed{\frac48=\frac12}$.

(iv) An even sum requires one of the 4 other odd digits:

$\boxed{\frac48=\frac12}$.

### Q13 — Elements, Exercise 6(a), Question 13

If $P(A)=0.4$, $P(B\mid A)=0.3$ and $P(B^{c}\mid A^{c})=0.2$, find

(i) $P(A\mid B)$.

(ii) $P(B\mid A^{c})$.

(iii) $P(B)$.

(iv) $P(A^{c})$.

(v) $P(A\cup B)$.

**Answer**

$P(A^c)=0.6$, $P(B\mid A)=0.3$ and $P(B\mid A^c)=1-0.2=0.8$.

$P(A\cap B)=0.4(0.3)=0.12$.

(i) $P(B)=0.4(0.3)+0.6(0.8)=0.60$, hence

$\boxed{P(A\mid B)=\frac{0.12}{0.60}=0.2}$.

(ii) $\boxed{P(B\mid A^c)=0.8}$.

(iii) $\boxed{P(B)=0.60}$.

(iv) $\boxed{P(A^c)=0.60}$.

(v) $\boxed{P(A\cup B)=0.4+0.6-0.12=0.88}$.

### Q14 — Elements, Exercise 6(a), Question 14

If $P(A)=0.6$, $P(B\mid A)=0.5$, find $P(A\cup B)$ if A, B are independent.

**Answer**

$P(A\cap B)=P(B\mid A)P(A)=0.5(0.6)=0.3$.

Independence gives $P(A\cap B)=P(A)P(B)$, so $P(B)=0.3/0.6=0.5$.

$\boxed{P(A\cup B)=0.6+0.5-0.3=0.8}$.

### Q15 — Elements, Exercise 6(a), Question 15

Two cards are drawn in succession from a deck of 52 cards. What is the probability that both cards are of denomination greater than 2 and less than 9?

**Answer**

The eligible denominations are 3, 4, 5, 6, 7 and 8: 24 cards. Drawing without replacement,

$\boxed{\frac{24}{52}\times\frac{23}{51}=\frac{46}{221}}$.

### Q16 — Elements, Exercise 6(a), Question 16

From a bag containing 5 black and 7 white balls, 3 balls are drawn in succession. Find the probability that

(i) all three are of the same colour.

(ii) each colour is represented.

**Answer**

(i) All black or all white:

$\begin{aligned}P(\text{same colour})&=\frac5{12}\frac4{11}\frac3{10}+\frac7{12}\frac6{11}\frac5{10}\\&=\frac1{22}+\frac7{44}\\&=\boxed{\frac9{44}}.\end{aligned}$

(ii) Use the complement:

$\boxed{P(\text{both colours})=1-\frac9{44}=\frac{35}{44}}$.

### Q17 — Elements, Exercise 6(a), Question 17

A die is rolled until a 6 is obtained. What is the probability that

(i) you end up in the second roll.

(ii) you end up in the third roll.

**Answer**

A non-six has probability $5/6$ and a six has probability $1/6$.

(i) Non-six, then six:

$\boxed{\frac56\times\frac16=\frac5{36}}$.

(ii) Two non-sixes, then six:

$\boxed{\left(\frac56\right)^2\times\frac16=\frac{25}{216}}$.

### Q18 — Elements, Exercise 6(a), Question 18

A person takes 3 tests in succession. The probability of his (her) passing the first test is 0.8. The probability of passing each successive test is 0.8 or 0.5 according as he passes or fails the preceding test. Find the probability of his (her) passing at least 2 tests.

**Answer**

Let S and F denote passing and failing. The paths with at least two passes are SSS, SSF, SFS and FSS.

$\begin{aligned}P(\text{at least 2 passes})&=0.8^3+0.8^2(0.2)+0.8(0.2)(0.5)+(0.2)(0.5)(0.8)\\&=0.512+0.128+0.080+0.080\\&=\boxed{0.8}.\end{aligned}$

### Q19 — Elements, Exercise 6(a), Question 19

A person takes 4 tests in succession. The probability of his (her) passing the first test is $p$, that of his (her) passing each succeeding test is $p$ or $p/2$ depending on his (her) passing or failing the preceding test. Find the probability of his (her) passing

(i) at least three tests.

(ii) just three tests.

**Answer**

The four paths with exactly three passes are SSSF, SSFS, SFSS and FSSS. Their probabilities are $p^3(1-p)$ and three copies of $p^3(1-p)/2$. The path SSSS has probability $p^4$.

(i)

$\boxed{P(\text{at least 3})=p^4+\frac52p^3(1-p)=\frac{p^3(5-3p)}2}$.

(ii)

$\boxed{P(\text{exactly 3})=p^3(1-p)+3\frac{p^3(1-p)}2=\frac52p^3(1-p)}$.

### Q20 — Elements, Exercise 6(a), Question 20

Given that all three faces are different in a throw of three dice, find the probability that

(i) at least one is a six.

(ii) the sum is 9.

**Answer**

With three different faces, the equally likely unordered sets of faces number $\binom63=20$.

(i) Sets with no six are chosen from the other five faces: $\binom53=10$. Thus

$\boxed{P(\text{at least one six}\mid\text{all different})=1-\frac{10}{20}=\frac12}$.

(ii) The distinct face sets with sum 9 are $\{1,2,6\}$, $\{1,3,5\}$ and $\{2,3,4\}$:

$\boxed{\frac3{20}}$.

### Q21 — Elements, Exercise 6(a), Question 22

Three persons hit a target with probabilities $\frac12$, $\frac13$ and $\frac14$ respectively. If each one shoots at the target once,

(i) find the probability that exactly one of them hits the target.

(ii) if only one of them hits the target what is the probability that it was the first person?

**Answer**

Let A, B and C denote hits by the first, second and third persons. The events are independent.

(i)

$\begin{aligned}P(\text{exactly one hit})&=P(AB^cC^c)+P(A^cBC^c)+P(A^cB^cC)\\&=\frac12\frac23\frac34+\frac12\frac13\frac34+\frac12\frac23\frac14\\&=\boxed{\frac{11}{24}}.\end{aligned}$

(ii) The probability that only the first person hits is $\frac12\cdot\frac23\cdot\frac34=\frac14$:

$\boxed{P(\text{first}\mid\text{exactly one})=\frac{1/4}{11/24}=\frac6{11}}$.

## Exercise 6(b): Sequential and repeated events

### Q22 — Elements, Exercise 6(b), Question 3

A and B play a game by alternately throwing a pair of dice. One who throws 8 wins the game. If A starts the game, find their chances of winning.

**Answer**

The probability of throwing a sum of 8 is $p=5/36$; failure has probability $q=31/36$. A wins on A's first turn or after two failed turns:

$\begin{aligned}P(A\text{ wins})&=p+q^2p+q^4p+\cdots\\&=\frac{p}{1-q^2}\\&=\boxed{\frac{36}{67}}.\end{aligned}$

B wins after A fails:

$\boxed{P(B\text{ wins})=\frac{qp}{1-q^2}=\frac{31}{67}}$.

### Q23 — Elements, Exercise 6(b), Question 4

A, B, C play a game by throwing a pair of dice in that order. One who throws 8 wins the game. If A starts the game, find their chances of winning.

**Answer**

Let $p=5/36$ be the chance of throwing 8 and $q=31/36$ the chance of not throwing 8. The chances are geometric series over cycles of three turns:

$\begin{aligned}P(A\text{ wins})&=\frac{p}{1-q^3}=\boxed{\frac{1296}{3373}},\\P(B\text{ wins})&=\frac{qp}{1-q^3}=\boxed{\frac{1116}{3373}},\\P(C\text{ wins})&=\frac{q^2p}{1-q^3}=\boxed{\frac{961}{3373}}.\end{aligned}$

The three probabilities add to 1.

### Q24 — Elements, Exercise 6(b), Question 5

There are 6 white and 4 black balls in a bag. If four are drawn successively (and not replaced), find the probability that they are alternately of different colour.

**Answer**

The two possible alternating orders are WBWB and BWBW.

$\begin{aligned}P(WBWB)&=\frac6{10}\frac4{9}\frac5{8}\frac3{7}=\frac1{14},\\P(BWBW)&=\frac4{10}\frac6{9}\frac3{8}\frac5{7}=\frac1{14}.\end{aligned}$

$\boxed{P(\text{alternating colours})=\frac1{14}+\frac1{14}=\frac17}$.

### Q25 — Elements, Exercise 6(b), Question 7

If you throw a pair of dice $n$ times, find the probability of getting at least one doublet.

**Answer**

For one throw, a doublet has probability $6/36=1/6$, so no doublet has probability $5/6$. The throws are independent:

$\boxed{P(\text{at least one doublet})=1-\left(\frac56\right)^n}$.

### Q26 — Elements, Exercise 6(b), Question 8

Suppose that the probability that your alarm goes off in the morning is 0.9. If the alarm goes off, the probability is 0.8 that you attend your 8 a.m class. If the alarm does not go off, the probability that you make your 8 a.m. class is 0.5. Find the probability that you make your 8 a.m. class.

**Answer**

Let A denote the alarm going off and M denote making the class.

$\begin{aligned}P(M)&=P(A)P(M\mid A)+P(A^c)P(M\mid A^c)\\&=0.9(0.8)+0.1(0.5)\\&=\boxed{0.77}.\end{aligned}$

## Exercise 6(c): Total probability and Bayes' theorem

### Q27 — Elements, Exercise 6(c), Question 1

There are 3 bags having respectively 4 white, 5 black and 3 white, 5 black and 5 white, 2 black balls. A bag is chosen at random and a ball is drawn from it. Find the probability that the ball is white.

**Answer**

The bags are equally likely. Their white-ball probabilities are $4/9$, $3/8$ and $5/7$.

$\begin{aligned}P(W)&=\frac13\left(\frac49+\frac38+\frac57\right)\\&=\frac13\left(\frac{224+189+360}{504}\right)\\&=\boxed{\frac{773}{1512}}.\end{aligned}$

### Q28 — Elements, Exercise 6(c), Question 2

There are 25 girls and 15 boys in class XI and 30 boys and 20 girls in class XII. If a student chosen from a class, selected at random, happens to be a boy, find the probability that he has been chosen from class XII.

**Answer**

A class is selected at random, so $P(XI)=P(XII)=1/2$. The conditional probabilities of selecting a boy are

$P(B\mid XI)=\frac{15}{40}=\frac38,\qquad P(B\mid XII)=\frac{30}{50}=\frac35$.

By Bayes' theorem,

$\begin{aligned}P(XII\mid B)&=\frac{P(XII)P(B\mid XII)}{P(XI)P(B\mid XI)+P(XII)P(B\mid XII)}\\&=\frac{\frac12\cdot\frac35}{\frac12\cdot\frac38+\frac12\cdot\frac35}\\&=\boxed{\frac8{13}}.\end{aligned}$

### Q29 — Elements, Exercise 6(c), Question 3

Out of the adult population in a village 50% are farmers, 30% do business and 20% are service holders. It is known that 10% of the farmers, 20% of the business holders and 50% of service holders are above poverty line. What is the probability that a member chosen from any one of the adult population, selected at random, is above poverty line?

**Answer**

Let A denote being above the poverty line; F, B and S denote farmer, business holder and service holder.

$\begin{aligned}P(A)&=P(F)P(A\mid F)+P(B)P(A\mid B)+P(S)P(A\mid S)\\&=0.5(0.1)+0.3(0.2)+0.2(0.5)\\&=\boxed{0.21}.\end{aligned}$

### Q30 — Elements, Exercise 6(c), Question 4

Take the data of question number 3. If a member from any one of the adult population of the village, chosen at random, happens to be above poverty line, then estimate the probability that he is a farmer.

**Answer**

From Question 29, $P(A)=0.21$. Also, $P(F\cap A)=0.5(0.1)=0.05$.

$\boxed{P(F\mid A)=\frac{P(F\cap A)}{P(A)}=\frac{0.05}{0.21}=\frac5{21}}$.


## Exercise 6(d): Random variables and distributions

### Q31 — Elements, Exercise 6(d), Question 1

State which of the following tables can represent a probability distribution of a random variable $X$. Give a reason for each.

(a) $X: 0,1,2,3,4$; $P(X): 0.1,0.2,0.3,0.4,0.1$.

(b) $X: 0,1,2,3$; $P(X): 0.15,0.35,0.25,0.2$.

(c) $X: 0,1,2,3,4,5$; $P(X): 0.4,R,0.6,R^2,0.7,0.3$.

**Answer**

A probability distribution requires non-negative probabilities and total probability equal to 1.

(a) The sum is $1.1$, so it is not a distribution.

(b) The sum is $0.95$, so it is not a distribution.

(c) The sum is $2+R+R^2$. For real $R$, this is at least $1.75$, so it cannot equal 1. Hence it is not a distribution.

### Q32 — Elements, Exercise 6(d), Question 8

A random variable $X$ has the following probability distribution:

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| $P(X=x)$ | 0 | $R$ | $2R$ | $3R$ | $3R$ | $R$ |

Find (a) $R$, (b) $P(X<4)$, (c) $P(X\geq2)$ and (d) $P(2\leq X\leq5)$.

**Answer**

The total probability is 1:

$
R+2R+3R+3R+R=10R=1.
$

Thus $R=0.1$.

$
\begin{aligned}
P(X<4)&=6R=0.6,\\
P(X\geq2)&=9R=0.9,\\
P(2\leq X\leq5)&=9R=0.9.
\end{aligned}
$

### Q33 — Elements, Exercise 6(d), Question 2 (distribution and mean parts)

Find the probability distribution and mean of the number of doublets in four throws of a pair of fair dice. (The printed question also asks for variance; that subpart is omitted because variance is not listed in regular CHSE Unit VI.)

**Answer**

Let $X$ be the number of doublets in four independent throws of a pair of dice. For one throw, $p=1/6$ and $q=5/6$.

$
P(X=r)=\binom{4}{r}\left(\frac16\right)^r\left(\frac56\right)^{4-r},\quad r=0,1,2,3,4.
$

| $r$ | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| $P(X=r)$ | $625/1296$ | $500/1296$ | $150/1296$ | $20/1296$ | $1/1296$ |

$
E(X)=np=4\left(\frac16\right)=\boxed{\frac23}.
$