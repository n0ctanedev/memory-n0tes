---
title: "Alternating Current — Derivations"
description: "Step-by-step derivations for sinusoidal RMS values, AC element phase relations, series LCR impedance, resonance, power, generator emf and transformer ratio."
topic: phys
sidebar:
  label: "Derivations"
  order: 4
---

# Alternating Current — Derivations

The CHSE chapter specifies the series LCR circuit with phasors only. These derivations use sinusoidal steady state and phasor geometry; no differential-equation solution of the AC-driven LCR circuit is assumed in the CHSE section.

## 1. RMS value of a sinusoidal current

**Definition:** RMS current is the square root of the mean of the square of the instantaneous current over one complete period.

Let

$
i=I_m\sin\omega t
$

Then

$
I^2=\frac1T\int_0^T i^2\,dt
$

$
I^2=\frac{I_m^2}{T}\int_0^T\sin^2\omega t\,dt
$

Use $\sin^2\theta=(1-\cos2\theta)/2$:

$
I^2=\frac{I_m^2}{2T} \left[t-\frac{\sin2\omega t}{2\omega}\right]_0^T
$

Since $\omega T=2\pi$, $\sin2\omega T=\sin4\pi=0$:

$
I^2=\frac{I_m^2}{2T}(T)=\frac{I_m^2}{2}
$

Take the positive square root:

$
\boxed{I=\frac{I_m}{\sqrt2}}
$

The same calculation for $v=V_m\sin\omega t$ gives $V=V_m/\sqrt2$. The result assumes a pure sinusoid and averaging over an integer number of complete cycles.

## 2. Mean value over a positive half-cycle

For one positive half-cycle, let $\theta=\omega t$:

$
I_{half}=\frac1\pi\int_0^\pi I_m\sin\theta\,d\theta
$

$
I_{half}=\frac{I_m}{\pi}[-\cos\theta]_0^\pi =\frac{I_m}{\pi}(2)
$

$
\boxed{I_{half}=\frac{2I_m}{\pi}}
$

Over a complete cycle, positive and negative halves cancel, so the algebraic mean is zero.

## 3. Current in a pure resistor

Take $v=V_m\sin\omega t$ across a resistor $R$.

By Ohm's law,

$
i=\frac vR=\frac{V_m}{R}\sin\omega t
$

Define $I_m=V_m/R$:

$
i=I_m\sin\omega t
$

The current has the same phase as the voltage:

$
\boxed{\phi=0,\qquad Z=R}
$

Thus a pure resistor does not produce a phase difference between current and voltage.

## 4. Current in a pure inductor

For an ideal inductor,

$
v=L\frac{di}{dt}
$

With $v=V_m\sin\omega t$,

$
\frac{di}{dt}=\frac{V_m}{L}\sin\omega t
$

Integrate:

$
i=-\frac{V_m}{\omega L}\cos\omega t+K
$

For steady sinusoidal AC, the constant DC term $K$ is zero:

$
i=\frac{V_m}{\omega L}\sin\left(\omega t-\frac\pi2\right)
$

Therefore the current amplitude is $I_m=V_m/(\omega L)$ and

$
\boxed{X_L=\omega L,\qquad I_m=\frac{V_m}{X_L}}
$

Current lags voltage by $\pi/2$ (90°). The phase relation is for the ideal inductor; a real coil has winding resistance as well.

## 5. Current in a pure capacitor

For a capacitor,

$
q=Cv,\qquad i=\frac{dq}{dt}=C\frac{dv}{dt}
$

With $v=V_m\sin\omega t$,

$
i=\omega CV_m\cos\omega t
$

Use $\cos\omega t=\sin(\omega t+\pi/2)$:

$
i=I_m\sin\left(\omega t+\frac\pi2\right)
$

where $I_m=\omega CV_m$. Therefore,

$
\boxed{X_C=\frac1{\omega C},\qquad I_m=\frac{V_m}{X_C}}
$

Current leads voltage by $\pi/2$ (90°).

## 6. Impedance of a series LCR circuit

In a series circuit the same current $I$ flows through all three components. Choose current as the horizontal phasor reference.

- Resistor voltage $V_R=IR$ lies along the current.
- Inductor voltage $V_L=IX_L$ is upward, leading current by 90°.
- Capacitor voltage $V_C=IX_C$ is downward, lagging current by 90°.

The vertical component of the net supply-voltage phasor is $V_L-V_C$; its horizontal component is $V_R$.

By Pythagoras,

$
V^2=V_R^2+(V_L-V_C)^2
$

Substitute the component magnitudes:

$
V^2=(IR)^2+\left[I(X_L-X_C)\right]^2
$

Factor $I^2$:

$
V^2=I^2\left[R^2+(X_L-X_C)^2\right]
$

Since $Z=V/I$,

$
\boxed{Z=\sqrt{R^2+(X_L-X_C)^2}}
$

And the phase angle follows from the phasor triangle:

$
\tan\phi=\frac{V_L-V_C}{V_R}
$

$
\boxed{\tan\phi=\frac{X_L-X_C}{R}}
$

The sign of $X_L-X_C$ identifies net inductive or capacitive behaviour.

## 7. Resonant frequency of a series LCR circuit

At resonance, the inductive and capacitive reactances are equal:

$
X_L=X_C
$

$
\omega_0L=\frac1{\omega_0C}
$

Multiply by $\omega_0C$:

$
\omega_0^2LC=1
$

Take the positive root:

$
\boxed{\omega_0=\frac1{\sqrt{LC}}}
$

Since $\omega_0=2\pi f_0$,

$
\boxed{f_0=\frac1{2\pi\sqrt{LC}}}
$

At this frequency the net reactance is zero. Hence $Z=R$, the current is $V/R$ and the current is in phase with the source voltage. In a passive series circuit this is the frequency of maximum current.

## 8. Average power in an AC circuit

Let

$
v=V_m\sin\omega t,\qquad i=I_m\sin(\omega t-\phi)
$

Instantaneous power:

$
p=vi=V_mI_m\sin\omega t\sin(\omega t-\phi)
$

Use

$
\sin A\sin B=\frac12[\cos(A-B)-\cos(A+B)]
$

Then

$
p=\frac{V_mI_m}{2} [\cos\phi-\cos(2\omega t-\phi)]
$

Over one complete cycle the second cosine averages to zero. Therefore,

$
P_{avg}=\frac{V_mI_m}{2}\cos\phi
$

Since $V=V_m/\sqrt2$ and $I=I_m/\sqrt2$,

$
\boxed{P=VI\cos\phi}
$

For a series LCR circuit, $\cos\phi=R/Z$ and $V=IZ$:

$
P=VI\frac RZ=I^2ZR/Z=I^2R
$

Therefore,

$
\boxed{P=VI\cos\phi=I^2R}
$

An ideal pure inductor or capacitor has $\phi=\pm90^\circ$, so its average power is zero.

## 9. AC generator: induced emf

A coil with $N$ turns and area $A$ rotates at constant angular speed $\omega$ in a uniform magnetic field $B$. Let $\theta=\omega t$ be the angle between the field and the area normal.

Flux through one turn is $\Phi_B=BA\cos\omega t$. The flux linkage is:

$
N\Phi_B=NBA\cos\omega t
$

Faraday's law gives

$
\mathcal E=-\frac{d(N\Phi_B)}{dt}
$

$
\mathcal E=-NBA(-\omega\sin\omega t)
$

$
\mathcal E=NBA\omega\sin\omega t
$

Therefore,

$
\boxed{\mathcal E=\mathcal E_m\sin\omega t,\qquad \mathcal E_m=NBA\omega}
$

The induced emf changes sign every half-turn. Slip rings and brushes allow the external circuit to receive this alternating emf.

## 10. Ideal transformer ratio

Let the primary and secondary windings have $N_p$ and $N_s$ turns. For ideal coupling, the same changing magnetic flux $\Phi$ links each turn of both coils.

Faraday's law gives the induced RMS magnitudes:

$
V_p=N_p\left|\frac{d\Phi}{dt}\right|,\qquad V_s=N_s\left|\frac{d\Phi}{dt}\right|
$

Divide:

$
\boxed{\frac{V_s}{V_p}=\frac{N_s}{N_p}}
$

For an ideal transformer, input power equals output power:

$
V_pI_p=V_sI_s
$

Substitute the turns ratio:

$
\boxed{\frac{I_s}{I_p}=\frac{N_p}{N_s}}
$

The current ratio is inverse to the voltage/turns ratio. In a real transformer, losses make output power smaller than input power.

## 11. Transformer energy-transfer check

A transformer transfers energy through the changing magnetic field in the core. The ideal ratio assumes:

- negligible winding resistance and copper loss;
- negligible core hysteresis and eddy-current losses;
- negligible flux leakage;
- a common flux linking both windings.

The laminated core reduces eddy-current losses; soft magnetic material reduces hysteresis losses. These construction choices improve efficiency but do not make a real transformer perfectly lossless.
