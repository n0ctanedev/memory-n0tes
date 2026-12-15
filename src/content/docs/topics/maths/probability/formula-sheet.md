---
title: "Probability — Formula Sheet"
description: "Boxed Probability formulas for CHSE core and clearly separated entrance/textbook extensions."
sidebar:
  label: "Formula Sheet"
  order: 4
tags:
  - "Probability formula sheet"
  - "Conditional probability"
  - "Conditional complement"
  - "Multiplication theorem"
  - "Independent events"
  - "Total probability"
  - "Bayes' theorem"
  - "Probability distribution"
  - "Expected value"
  - "Addition theorem"
  - "Variance"
  - "Standard deviation"
  - "Bernoulli trials"
  - "Binomial distribution"
---

# Probability — Formula Sheet

Use the conditions first. Each boxed result is a separate formula to recall. The current CHSE BFC-PCMB Rationalised 2024 core includes conditional probability, the multiplication theorem, independent events, total probability and Bayes' theorem. Discrete random-variable distributions and expectation are retained below as JEE/Elements extensions; they appeared in the older 2023 subject-specific syllabus but are not in the current rationalised Board unit.

## CHSE core

### Conditional probability

Condition: $P(B)>0$.

<!-- formula-result -->
$
\boxed{P(A\mid B)=\frac{P(A\cap B)}{P(B)}}
$

### Conditional complement

Condition: $P(B)>0$.

<!-- formula-result -->
$
\boxed{P(A'\mid B)=1-P(A\mid B)}
$

### Multiplication theorem

<!-- formula-result -->
$
\boxed{P(A\cap B)=P(A)P(B\mid A)}
$

For three successive events:

<!-- formula-result -->
$
\boxed{P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B)}
$

### Independent events

<!-- formula-result -->
$
\boxed{P(A\cap B)=P(A)P(B)}
$

### Total probability

Condition: $E_1,\ldots,E_n$ form a pairwise-disjoint, exhaustive partition of $S$.

<!-- formula-result -->
$
\boxed{P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
$

### Bayes' theorem

Conditions: $E_1,\ldots,E_n$ form a partition and $P(A)>0$.

<!-- formula-result -->
$
\boxed{P(E_k\mid A)=\frac{P(E_k)P(A\mid E_k)}{\displaystyle\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}}
$


---

## JEE and Elements textbook extensions

<Aside type="caution">
  **Outside CHSE Odisha BFC-PCMB Rationalised 2024 Board syllabus:** The addition theorem, random-variable distributions/expectation, variance and binomial textbook material below are retained for the named JEE/Elements contexts. Random variables, distributions and expectation appeared in the older CHSE 2023 subject-specific syllabus but were not retained in the current rationalised Board unit. The JEE Advanced 2026 syllabus is historical until its 2027 syllabus is published. Probability is not a NEET subject.
</Aside>

### JEE Main 2027 / JEE Advanced 2026 — random-variable distribution

<!-- formula-result -->
$
\boxed{p_i\geq0,\qquad \sum_{i=1}^{n}p_i=1}
$

### JEE Advanced 2026 / Elements textbook reference — mean of a random variable

<!-- formula-result -->
$
\boxed{E(X)=\mu=\sum_{i=1}^{n}x_i p_i}
$

JEE Main 2027 lists random-variable probability distributions but does not separately specify the expectation formula in Unit 13. Mean of a random variable is specified in JEE Advanced 2026 and appears in the older Elements/CHSE 2023 textbook context; it is outside the current BFC-PCMB Rationalised 2024 Board core.

**Extension notation:** $p_i$ is the probability assigned to value $x_i$; for a binomial model, $p$ is the success probability and $q=1-p$.

### JEE Main 2027 addition theorem (JEE Advanced 2026 reference)

<!-- formula-result -->
$
\boxed{P(A\cup B)=P(A)+P(B)-P(A\cap B)}
$

For mutually exclusive events, $P(A\cap B)=0$.

<Aside type="note">
  **Scope limitation:** Binomial distribution is retained as an Elements/textbook enrichment. Do not assume it is part of the JEE Main 2027 or JEE Advanced 2026 syllabus unless the target session's official document says so.
</Aside>


### Elements / JEE Advanced 2026 reference: variance and standard deviation

<!-- formula-result -->
$
\boxed{\operatorname{Var}(X)=E[(X-\mu)^2]=E(X^2)-\mu^2}
$

<!-- formula-result -->
$
\boxed{E(X^2)=\sum_{i=1}^{n}x_i^2p_i}
$

<!-- formula-result -->
$
\boxed{\sigma=\sqrt{\operatorname{Var}(X)}}
$

### Elements textbook extension: binomial distribution

Conditions: fixed $n$, independent trials and constant success probability $p$; $q=1-p$.

<!-- formula-result -->
$
\boxed{P(X=r)=\binom{n}{r}p^rq^{n-r},\qquad r=0,\ldots,n}
$

<!-- formula-result -->
$
\boxed{E(X)=np}
$

<!-- formula-result -->
$
\boxed{\operatorname{Var}(X)=npq}
$
