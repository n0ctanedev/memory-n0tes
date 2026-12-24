---
title: "Electromagnetic Induction — Boards Questions"
description: "CHSE-focused written-response practice with complete worked answers for Electromagnetic Induction."
topic: phys
sidebar:
  label: "Boards Questions"
  order: 5
---

# Electromagnetic Induction — Boards Questions

The items are written-response practice, not MCQs. The mark labels indicate suggested answer depth only; they are not claimed CHSE allocations.

## Quick navigation

- [Faraday's law, flux and Lenz's law](#faradays-law-flux-and-lenzs-law)
- [Motional emf](#motional-emf)
- [Self-induction](#self-induction)
- [Mutual induction](#mutual-induction)
- [Mixed applications](#mixed-applications)

## Faraday's law, flux and Lenz's law

### Q01 — State Faraday's laws of electromagnetic induction.

**2 marks** · **CHSE Physics Question Bank · Q37 (official question bank, not an annual-paper PYQ)**

**Answer**

1. An emf is induced in a circuit whenever the magnetic flux linked with it changes.
2. The magnitude of induced emf equals the rate of change of flux linkage:

$
\mathcal E=-N\frac{d\Phi_B}{dt}
$

The minus sign expresses Lenz's law.

### Q02 — State Lenz's law and mention its significance.

**2 marks** · **CHSE Physics Question Bank · Q36 (official question bank, not an annual-paper PYQ)**

**Answer**

The induced current flows in such a direction that the magnetic field produced by it opposes the change in magnetic flux that produces it. Its significance is that it determines the direction of induced current and is consistent with conservation of energy.

### Q03 — Define magnetic flux and state its SI unit.

**2 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section A, MCQ 1 adapted to a written definition**

**Answer**

Magnetic flux through a surface is the surface integral of the magnetic field over that surface:

$
\Phi_B=\int_S\vec B\cdot d\vec A
$

For a plane surface in a uniform field, $\Phi_B=BA\cos\theta$, where $\theta$ is measured from the surface normal. The SI unit is weber (Wb).

### Q04 — Why is the angle in $\Phi_B=BA\cos\theta$ measured from the normal?

**2 marks** · **Original practice — not a PYQ**

**Answer**

Flux is the dot product of the magnetic field and the area vector. The area vector is perpendicular to the surface, so its angle with $\vec B$ is the angle used in the cosine. If the angle is measured from the plane, the expression is $BA\sin\alpha$.

### Q05 — Explain two ways in which the magnetic flux linked with a stationary coil can be changed.

**3 marks** · **Original practice — not a PYQ**

**Answer**

The flux can be changed by varying the magnetic-field strength through the stationary coil or by changing the angle between the field and the coil's area vector. The area of a flexible loop could also change. A changing flux induces an emf according to Faraday's law.

### Q06 — A coil has 150 turns. Flux per turn decreases from $6.0\times10^{-4}\,\mathrm{Wb}$ to $2.0\times10^{-4}\,\mathrm{Wb}$ in $0.020\,\mathrm{s}$. Find the magnitude of average induced emf.

**3 marks** · **Original numerical practice — not a PYQ**

**Answer**

Given $N=150$, $\Delta\Phi_B=2.0\times10^{-4}-6.0\times10^{-4}=-4.0\times10^{-4}\,\mathrm{Wb}$ and $\Delta t=0.020\,\mathrm{s}$.

$
\begin{aligned}
|\mathcal E_{avg}|&=N\frac{|\Delta\Phi_B|}{\Delta t} \\
&=150\times\frac{4.0\times10^{-4}}{0.020} \\
&=3.0\,\mathrm V
\end{aligned}
$

**Result:** $3.0\,\mathrm V$.

### Q07 — What is the difference between induced emf and induced current?

**2 marks** · **Original practice — not a PYQ**

**Answer**

Induced emf is the energy supplied per unit charge around the circuit due to changing flux. Induced current is the actual rate of charge flow. An induced emf can exist in an open circuit, but sustained induced current requires a closed conducting path.

### Q08 — Explain why a coil in a strong but steady magnetic field does not necessarily have an induced emf.

**2 marks** · **Original practice — not a PYQ**

**Answer**

Faraday's law depends on the rate of change of flux, not on the magnitude of the field alone. If the coil is stationary and its area and orientation are fixed in a steady field, the flux is constant, so $d\Phi_B/dt=0$ and no emf is induced.

### Q09 — Explain the direction of induced current when a north pole approaches a coil.

**3 marks** · **Original practice — not a PYQ**

**Answer**

The approaching north pole increases magnetic flux through the coil. By Lenz's law, the coil produces a field opposing this increase. Its face nearest the magnet becomes a north pole, repelling the approaching north pole. The current direction follows from the right-hand grip rule.

### Q10 — Explain why the induced magnetic field may point in the same direction as the external field.

**3 marks** · **Original practice — not a PYQ**

**Answer**

Lenz's law opposes the change in flux, not the external field itself. If the external field through the loop is decreasing, the induced field acts in the same direction as the external field to oppose the decrease. If the external field is increasing, the induced field acts opposite to it.

### Q11 — How does Lenz's law agree with conservation of energy?

**3 marks** · **CHSE Physics Question Bank · Q36 significance; explanatory practice**

**Answer**

When a magnet is moved toward a conducting coil, the induced current produces a magnetic force opposing the approach. An external agent must do work to continue moving the magnet. This work is converted into electrical energy and, in a resistive circuit, heat. If the induced current aided the change, energy would be produced without external work. Thus Lenz's law is consistent with conservation of energy.

## Motional emf

### Q12 — What is motional emf? State the condition for using $\mathcal E=Blv$.

**2 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section A, MCQ 6 (magnitude of emf)**

**Answer**

Motional emf is the emf induced across a conductor because it moves through a magnetic field and charges in it experience magnetic force. For a straight rod, $\mathcal E=Blv$ when the rod, its velocity and the uniform magnetic field are mutually perpendicular.

### Q13 — Two parallel conductors $ab$ and $cd$ are joined at one end by a conductor $ac$ to form a U-shaped circuit. A conducting bar $ef$ rests across the rails and moves at constant speed $v$ parallel to them in a uniform magnetic field $B$ perpendicular to the plane of the circuit. Derive the magnitude and sense of the induced emf in the bar.

**5 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section C, Q2**

**Answer**

Let the distance between the parallel rails (the length of the sliding bar) be $l$, and let the bar move through distance $x$ in time $t$.

The area enclosed by the U-shaped conductor and the moving bar is

$
A=lx.
$

The magnetic flux through the circuit is

$
\Phi_B=BA=Blx
$

for the field perpendicular to the plane. Since $B$ and $l$ are constant,

$
\begin{aligned}
\left|\mathcal E\right| \\
&=\left|\frac{d\Phi_B}{dt}\right| \\
&=Bl\left|\frac{dx}{dt}\right| \\
&=Blv.
\end{aligned}
$

Therefore,

$
\boxed{|\mathcal E|=Blv}.
$

The direction is given by Lenz's law: the induced current creates a magnetic field opposing the change in flux caused by the sliding bar. Equivalently, use the right-hand rule for $\vec v\times\vec B$ to identify the higher-potential end of the bar. The precise clockwise/anticlockwise sense depends on the specified field direction and motion direction; reversing either reverses the induced current.

### Q14 — A rod of length $0.25\,\mathrm m$ moves at $4.0\,\mathrm{m\,s^{-1}}$ perpendicular to a uniform field of $0.60\,\mathrm T$. Find the induced emf.

**2 marks** · **Original numerical practice — not a PYQ**

**Answer**

$
\begin{aligned}
\mathcal E&=Blv \\
&=(0.60)(0.25)(4.0) \\
&=0.60\,\mathrm V
\end{aligned}
$

**Result:** $0.60\,\mathrm V$.

### Q15 — A rod slides on conducting rails in a uniform magnetic field. Explain the direction of the magnetic force on the rod.

**3 marks** · **Original practice — not a PYQ**

**Answer**

The motion produces an emf and current in the closed rail circuit. The current-carrying rod experiences a magnetic force. By Lenz's law, this force opposes the motion that causes the change in flux. An external pull is required to maintain constant speed.

## Self-induction

### Q16 — Define self-induction and self-inductance.

**2 marks** · **CHSE Physics Question Bank · Q45 (official question bank, not an annual-paper PYQ)**

**Answer**

Self-induction is the phenomenon in which a change of current in a coil changes its own magnetic flux and induces an emf in that coil. Self-inductance is the proportionality constant between current and flux linkage for a fixed linear coil:

$
L=\frac{N\Phi_B}{I}
$

### Q17 — State the SI unit of self-inductance and define one henry.

**2 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section A, MCQ 7**

**Answer**

The SI unit is henry (H). A coil has inductance $1\,\mathrm H$ if a current changing at $1\,\mathrm{A\,s^{-1}}$ induces an emf of magnitude $1\,\mathrm V$.

### Q18 — A coil's current falls uniformly from $5.0\,\mathrm A$ to zero in $0.10\,\mathrm s$. The induced emf magnitude is $200\,\mathrm V$. Find its self-inductance.

**3 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section B, Q16**

**Answer**

Given $|\Delta I|=5.0\,\mathrm A$, $\Delta t=0.10\,\mathrm s$ and $|\mathcal E|=200\,\mathrm V$.

$
\begin{aligned}
L&=\frac{|\mathcal E|}{|\Delta I/\Delta t|} \\
&=\frac{200}{5.0/0.10} \\
&=4.0\,\mathrm H
\end{aligned}
$

**Result:** $4.0\,\mathrm H$.

### Q19 — A coil has a self-induced emf of $30\,\mathrm{mV}$ when the current changes at $3.0\,\mathrm{A\,s^{-1}}$. Find its inductance.

**2 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section B, Q18**

**Answer**

$
\begin{aligned}
L&=\frac{|\mathcal E|}{|dI/dt|} \\
&=\frac{30\times10^{-3}}{3.0} \\
&=10\times10^{-3}\,\mathrm H
\end{aligned}
$

**Result:** $10\,\mathrm{mH}$.

### Q20 — A coil has 1000 turns and current $2.5\,\mathrm A$. The magnetic flux through each turn is $0.5\,\mu\mathrm{Wb}$. Find the self-inductance.

**3 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section B, Q19**

**Answer**

Flux linkage is

$
N\Phi_B=1000(0.5\times10^{-6})=5.0\times10^{-4}\,\mathrm{Wb}
$

Therefore,

$
\begin{aligned}
L&=\frac{N\Phi_B}{I} \\
&=\frac{5.0\times10^{-4}}{2.5} \\
&=2.0\times10^{-4}\,\mathrm H
\end{aligned}
$

**Result:** $0.20\,\mathrm{mH}$.

### Q21 — State the factors on which the self-inductance of a long solenoid depends.

**3 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section A, MCQ 8 and 13**

**Answer**

For a long solenoid,

$
L=\frac{\mu N^2A}{\ell}
$

Thus $L$ increases with permeability $\mu$, the square of turn count $N^2$, and cross-sectional area $A$; it decreases with length $\ell$. The result assumes an ideal long solenoid and a linear magnetic medium.

### Q22 — Explain why the induced emf in a coil is called a back emf.

**2 marks** · **Original practice — not a PYQ**

**Answer**

The self-induced emf opposes the change in current that produces it. When current is increasing, it acts against the increase; when current is decreasing, it acts to maintain the current. Hence it acts against the applied cause and is called back emf.

## Mutual induction

### Q23 — Define mutual induction and mutual inductance.

**2 marks** · **Original practice based on the CHSE mutual-induction syllabus item**

**Answer**

Mutual induction is the production of emf in one coil due to a change of current in a nearby coil. Mutual inductance $M$ is the flux linkage of the second coil per unit current in the first:

$
M=\frac{N_2\Phi_{21}}{I_1}
$

### Q24 — Two coils have mutual inductance $1.5\,\mathrm H$. If the current in the primary coil changes from $0$ to $20\,\mathrm A$, find the change in flux linkage of the secondary coil.

**2 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section B, Q17**

**Answer**

By definition of mutual inductance,

$
M=\frac{\Delta(N_2\Phi_{21})}{\Delta I_1}.
$

Therefore,

$
\begin{aligned}
\Delta(N_2\Phi_{21})&=M\Delta I_1 \\
&=1.5(20-0) \\
&=30\,\mathrm{Wb\,turn}.
\end{aligned}
$

**Result:** $30\,\mathrm{Wb\,turn}$.

### Q25 — A changing current of $3.0\,\mathrm{A\,s^{-1}}$ in one coil induces an emf of $30\,\mathrm{mV}$ in a nearby coil. Find their mutual inductance.

**2 marks** · **Original practice — not a PYQ**

**Answer**

$
\begin{aligned}
M&=\frac{|\mathcal E_2|}{|dI_1/dt|} \\
&=\frac{30\times10^{-3}}{3.0} \\
&=0.010\,\mathrm H
\end{aligned}
$

**Result:** $10\,\mathrm{mH}$.

### Q26 — Explain the factors affecting mutual inductance between two coils.

**3 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section A, MCQ 12 expanded**

**Answer**

Mutual inductance depends on the number of turns of both coils, their area and geometry, their relative orientation and separation, the permeability of the medium/core, and the fraction of magnetic flux from one coil that links the other. Better magnetic coupling increases $M$.

### Q27 — Distinguish self-induction from mutual induction.

**3 marks** · **Original practice — not a PYQ**

**Answer**

Self-induction occurs when a changing current in a coil induces emf in the same coil; its coefficient is $L$ and $\mathcal E=-L\,dI/dt$. Mutual induction occurs when current change in one coil induces emf in another; its coefficient is $M$ and $\mathcal E_2=-M\,dI_1/dt$. Both have SI unit henry.

## Mixed applications

### Q28 — Why does a stationary coil in a steady non-uniform magnetic field have no induced emf?

**2 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section B, Q9**

**Answer**

Although the field varies from point to point, the coil is stationary and the field is steady. The magnetic flux through the coil therefore remains constant in time. Hence Faraday's law gives zero induced emf.

### Q29 — Does the induced emf in a coil depend on its number of turns and its resistance? Justify both answers.

**3 marks** · **Government of Odisha CHSE-pattern Physics Workbook · Chapter 6, Section B, Q6**

**Answer**

Yes, the induced emf is directly proportional to the number of turns for the same flux-change rate per turn:

$
|\mathcal E|=N\left|\frac{d\Phi_B}{dt}\right|
$

No, the induced emf does not depend on the coil's resistance. Resistance changes the induced current according to $I=|\mathcal E|/R$, not the Faraday emf itself.

### Q30 — A 50-turn coil has flux per turn $\Phi_B=2.0\times10^{-3}t$ Wb, where $t$ is in seconds. The coil resistance is $5.0\,\Omega$. Find the induced emf magnitude and current magnitude.

**3 marks** · **Original numerical practice — not a PYQ**

**Answer**

The flux-change rate per turn is

$
\frac{d\Phi_B}{dt}=2.0\times10^{-3}\,\mathrm{Wb\,s^{-1}}
$

Magnitude of induced emf:

$
\begin{aligned}
|\mathcal E|&=N\frac{d\Phi_B}{dt} \\
&=50(2.0\times10^{-3})=0.10\,\mathrm V
\end{aligned}
$

Since the coil is closed and its resistance is $5.0\,\Omega$,

$
\begin{aligned}
I&=\frac{|\mathcal E|}{R} \\
&=\frac{0.10}{5.0}=0.020\,\mathrm A
\end{aligned}
$

**Result:** $|\mathcal E|=0.10\,\mathrm V$ and $I=20\,\mathrm{mA}$.
