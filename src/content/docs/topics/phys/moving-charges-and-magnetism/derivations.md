---
title: "Moving Charges and Magnetism — Derivations"
description: "Reproducible derivations for Biot–Savart law, circular loops, Ampere's law, parallel-wire force, current-loop torque and galvanometer conversion."
sidebar:
  label: "Derivations"
  order: 3
---

# Moving Charges and Magnetism — Derivations

The derivations below follow the CHSE P4 theory outcomes and the prescribed NCERT treatment. Each derivation states its assumptions and keeps the direction and angle conventions explicit.

## Magnetic field at the centre of a circular current loop

Consider a circular loop of radius $R$ carrying current $I$. A small element $dell$ is at the same distance $R$ from the centre. The angle between $decell$ and the radius vector to the centre is $90^circ$.

From Biot–Savart law,

$
dB=rac{mu_0}{4pi}rac{I,dell}{R^2}.
$

By symmetry, transverse components cancel and all axial components add. Therefore,

$
egin{aligned}
B&=oint dB\
&=rac{mu_0 I}{4pi R^2}oint dell\
&=rac{mu_0 I}{4pi R^2}(2pi R)\
&=rac{mu_0 I}{2R}.
end{aligned}
$

For $N$ closely wound turns,

$
oxed{B=rac{mu_0 NI}{2R}}.
$

## Magnetic field on the axis of a circular loop

At a point P on the axis at distance $x$ from the centre, the distance from each current element is $r=sqrt{R^2+x^2}$. The transverse field components cancel by symmetry. The axial component is $dBcosalpha$, where $cosalpha=R/r$.

$
dB_x=rac{mu_0}{4pi}rac{I,dell}{r^2}rac{R}{r}
=rac{mu_0 I R,dell}{4pi(R^2+x^2)^{3/2}}.
$

Integrating around the loop,

$
egin{aligned}
B_x&=rac{mu_0 I R}{4pi(R^2+x^2)^{3/2}}oint dell\
&=rac{mu_0 I R}{4pi(R^2+x^2)^{3/2}}(2pi R).
end{aligned}
$

Thus, for $N$ turns,

$
oxed{B_x=rac{mu_0 NIR^2}{2(R^2+x^2)^{3/2}}}.
$

At $x=0$, this reduces to the centre-field result.

## Magnetic field near an infinitely long straight wire using Ampere's law

Take a circular Amperian path of radius $r$ centred on the straight wire. By cylindrical symmetry, the magnetic field is tangential to the path and has constant magnitude.

$
egin{aligned}
ointec Bcdot decell&=mu_0 I\
Boint dell&=mu_0 I\
B(2pi r)&=mu_0 I.
end{aligned}
$

Therefore,

$
oxed{B=rac{mu_0 I}{2pi r}}.
$

The direction follows the right-hand thumb rule.

## Force between two long parallel current-carrying conductors

Let conductor 1 carry current $I_1$ and conductor 2 carry current $I_2$. Their separation is $d$.

The magnetic field produced by conductor 1 at conductor 2 is

$
B_1=rac{mu_0 I_1}{2pi d}.
$

The force on length $L$ of conductor 2 is $F_{21}=I_2LB_1$, since the wire is perpendicular to the local magnetic field:

$
egin{aligned}
F_{21}&=I_2Lrac{mu_0 I_1}{2pi d}\
&=rac{mu_0 I_1I_2L}{2pi d}.
end{aligned}
$

Hence,

$
oxed{rac{F}{L}=rac{mu_0 I_1I_2}{2pi d}}.
$

Using the right-hand rule, currents in the same direction attract and currents in opposite directions repel. The two forces are equal and opposite.

## Torque on a rectangular current-carrying loop

A rectangular coil has $N$ turns, length $l$, breadth $b$, and area $A=lb$. It carries current $I$ in a uniform field $B$. Let $	heta$ be the angle between the coil's normal and $ec B$.

The two sides parallel to the field experience zero force. The other two sides experience equal and opposite forces of magnitude $F=NIbB$. Their perpendicular separation is $lsin	heta$.

$
egin{aligned}
	au&=F(lsin	heta)\
&=NIbB,lsin	heta\
&=NIABsin	heta.
end{aligned}
$

Thus,

$
oxed{	au=NIABsin	heta}.
$

Defining magnetic dipole moment $m=NIA$ along the coil normal,

$
oxed{ec	au=ec m	imesec B}.
$

## Current sensitivity of a moving-coil galvanometer

For a coil of $N$ turns and area $A$ in a radial magnetic field $B$, magnetic torque is $NIAB$. If $C$ is the torsional constant and $	heta$ the equilibrium deflection, restoring torque is $C	heta$.

At equilibrium,

$
egin{aligned}
NIAB&=C	heta\
rac{	heta}{I}&=rac{NAB}{C}.
end{aligned}
$

Therefore,

$
oxed{S_I=rac{	heta}{I}=rac{NAB}{C}}.
$

## Conversion of a galvanometer into an ammeter

Let the galvanometer resistance be $G$, full-scale current $I_g$, and required ammeter range $I$. Connect a shunt resistance $S$ in parallel with the galvanometer. The potential difference across the two parallel branches is equal:

$
I_gG=(I-I_g)S.
$

Therefore,

$
oxed{S=rac{I_gG}{I-I_g}}.
$

Since the shunt is small, the effective resistance of the ammeter is low. The ammeter is connected in series with the circuit branch.

## Conversion of a galvanometer into a voltmeter

Let the required voltmeter range be $V$. Connect a resistance $R$ in series with the galvanometer. At full-scale deflection, current is $I_g$ and the total resistance is $G+R$:

$
egin{aligned}
V&=I_g(G+R)\
R&=rac{V}{I_g}-G.
end{aligned}
$

Therefore,

$
oxed{R=rac{V}{I_g}-G}.
$

The added resistance is large, making the voltmeter's effective resistance high. A voltmeter is connected in parallel across the component.
