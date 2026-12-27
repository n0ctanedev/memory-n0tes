---
title: "Ray Optics — Derivations"
description: "Step-by-step derivations of the spherical mirror equation, refraction at a spherical surface, thin-lens formula, lens-maker relation, prism minimum deviation and optical-instrument magnification."
sidebar:
  label: "Derivations"
  order: 5
tags:
  - "Ray optics derivations"
  - "Mirror formula derivation"
  - "Spherical mirror"
  - "Refraction at spherical surface"
  - "Thin lens formula"
  - "Lens maker formula"
  - "Prism minimum deviation"
  - "Microscope magnification"
  - "Telescope magnification"
topic: phys
---

# Ray Optics — Derivations

Use the Cartesian sign convention throughout. Distances are measured from the pole, optical centre or refracting-surface vertex. The derivations below use paraxial rays unless stated otherwise.

## 1. Relation between focal length and radius of curvature of a spherical mirror

**Aim:** show that $f=R/2$.

Consider a paraxial ray parallel to the principal axis striking a concave mirror at $M$. Let $C$ be the centre of curvature, $F$ the principal focus, and $D$ the foot of the perpendicular from $M$ to the principal axis. Let $\theta$ be the angle between $CM$ and the axis.

The normal at $M$ is $CM$. By the law of reflection, the reflected ray makes angle $2\theta$ with the principal axis. From the two right triangles:

$
\tan\theta=\frac{MD}{CD}
$

$
\tan2\theta=\frac{MD}{FD}
$

For paraxial rays, $\theta$ is small, so $\tan\theta\approx\theta$ and $\tan2\theta\approx2\theta$.

Therefore:

$
\frac{MD}{FD}\approx2\frac{MD}{CD}
$

Cancel $MD$:

$
FD\approx\frac{CD}{2}
$

For a paraxial ray, $D$ is very close to P, hence $FD\approx FP=f$ and $CD\approx CP=R$.

$
\boxed{f=\frac R2}
$

The same magnitude relation applies to concave and convex spherical mirrors; the sign of $f$ and $R$ follows the Cartesian convention.

## 2. Derivation of the spherical mirror equation

**Aim:** show that $\frac1v+\frac1u=\frac1f$.

Take an object point $A$ on the principal axis and an object tip $B$ above it. A paraxial ray from B parallel to the principal axis strikes the mirror at M and reflects through F, meeting the second ray at the image tip $B'$. Let P be the pole.

The triangles $B'FP$ and $MPF$ are similar (using the paraxial approximation that the small arc near P may be treated locally as a straight line). Thus:

$
\frac{A'B'}{MP}=\frac{B'F}{FP}
$

Since $MP$ and $AB$ have equal paraxial height:

$
\frac{A'B'}{AB}=\frac{B'F}{FP}
$

The triangles $A'B'P$ and $ABP$ are also similar:

$
\frac{A'B'}{AB}=\frac{B'P}{BP}
$

Equating the ratios and using directed distances gives:

$
\frac{v-f}{f}=\frac vu
$

Rearrange:

$
\frac vf=1+\frac vu
$

Divide by $v$:

$
\boxed{\frac1v+\frac1u=\frac1f}
$

The result is valid for concave and convex spherical mirrors and for real and virtual images when the signs are assigned consistently.

### Mirror magnification

From the similar triangles $A'B'P$ and $ABP$:

$
m=\frac{A'B'}{AB}=\frac{-v}{u}
$

Therefore:

$
\boxed{m=-\frac vu}
$

The minus sign encodes image orientation.

## 3. Refraction at a spherical surface

**Aim:** derive $\frac{n_2}{v}-\frac{n_1}{u}=\frac{n_2-n_1}{R}$.

A paraxial ray from object point O in medium $n_1$ strikes a spherical interface at a small height $h$ above the principal axis. The surface vertex is P, its centre of curvature is C, and the image point is I in medium $n_2$.

Let the small angles made by the incident ray, refracted ray and normal with the principal axis be $\alpha$, $\beta$ and $\gamma$, respectively. For paraxial rays, $\sin x\approx\tan x\approx x$ (in radians).

Snell's law is:

$
n_1\sin i=n_2\sin r
$

At the surface, for the usual left-to-right orientation, the angle of incidence is the sum of the incident-ray inclination and the normal inclination, while the refracted-ray angle is their difference:

$
i\approx\alpha+\gamma,\qquad r\approx\gamma-\beta
$

Snell's law then gives:

$
n_1(\alpha+\gamma)=n_2(\gamma-\beta)
$

Rearranging:

$
n_2\beta+n_1\alpha=(n_2-n_1)\gamma
$

For directed distances, $\alpha\approx-h/u$, $\beta\approx h/v$ and $\gamma\approx h/R$. Substituting these expressions and cancelling the common height gives:

$
\boxed{\frac{n_2}{v}-\frac{n_1}{u}=\frac{n_2-n_1}{R}}
$

**Sign check:** $R$ is positive if C is on the positive side of the vertex. $u$ and $v$ are also directed distances. A sign error here reverses the predicted curvature effect.

## 4. Thin-lens formula from two spherical refractions

**Aim:** derive $\frac1v-\frac1u=\frac1f$.

A thin lens of refractive index $n_l$ is surrounded by a medium of index $n_m$. Light first refracts at the first surface (radius $R_1$), travels through the lens, then refracts at the second surface (radius $R_2$).

For the first surface, if the intermediate image distance is $v_1$:

$
\frac{n_l}{v_1}-\frac{n_m}{u}=\frac{n_l-n_m}{R_1}
$

For the second surface, the intermediate image lies on the image side of that surface in the usual converging-lens construction. It acts as a **virtual object** for the second refraction, with directed object distance $u_2=+v_1$:

$
\frac{n_m}{v}-\frac{n_l}{v_1}=\frac{n_m-n_l}{R_2}
$

Add the two surface equations. The intermediate-image terms cancel:

$
\begin{aligned}
&n_m\left(\frac1v-\frac1u\right) \\
&=(n_l-n_m)\left(\frac1{R_1}-\frac1{R_2}\right)
\end{aligned}
$

Divide by $n_m$:

$
\frac1v-\frac1u= \left(\frac{n_l}{n_m}-1\right) \left(\frac1{R_1}-\frac1{R_2}\right)
$

The right-hand side is independent of $u$ and $v$; define it as $1/f$:

$
\boxed{\frac1v-\frac1u=\frac1f}
$

## 5. Lens-maker's formula

Comparing the result of the two spherical refractions with the thin-lens equation:

$
\frac1f= \left(\frac{n_l}{n_m}-1\right) \left(\frac1{R_1}-\frac1{R_2}\right)
$

Hence:

$
\boxed{\frac1f= \left(\frac{n_l}{n_m}-1\right) \left(\frac1{R_1}-\frac1{R_2}\right)}
$

In air, $n_m\approx1$ and $n_l=\mu$:

$
\boxed{\frac1f=(\mu-1)\left(\frac1{R_1}-\frac1{R_2}\right)}
$

For an equiconvex lens, $R_1=+R$ and $R_2=-R$:

$
\frac1f=(\mu-1)\left(\frac1R+\frac1R\right)
$

$
\boxed{f=\frac{R}{2(\mu-1)}}
$

## 6. Equivalent focal length of thin lenses in contact

For two thin lenses in contact, the first lens produces an intermediate image which acts as the object for the second lens. As their separation is negligible, the intermediate image distances cancel when the lens equations are added.

First lens:

$
\frac1{v_1}-\frac1u=\frac1{f_1}
$

Second lens: the intermediate image is a virtual object to the second lens, so its directed object distance is $u_2=+v_1$:

$
\frac1v-\frac1{v_1}=\frac1{f_2}
$

Add:

$
\frac1v-\frac1u=\frac1{f_1}+\frac1{f_2}
$

Define the equivalent focal length F:

$
\boxed{\frac1F=\frac1{f_1}+\frac1{f_2}}
$

Since lens power is $P=1/f$ in metres:

$
\boxed{P_{\mathrm{eq}}=P_1+P_2}
$

For $n$ lenses in contact, the reciprocal focal lengths or powers add algebraically. Use signed values.

## 7. Prism geometry and the minimum-deviation formula

The angle between the two refracting faces is A. Let $r_1$ and $r_2$ be the internal refraction angles. Geometry inside the prism gives:

$
\boxed{A=r_1+r_2}
$

The total deviation is the sum of the deviations at the two faces:

$
\delta=(i-r_1)+(e-r_2)
$

Using $r_1+r_2=A$:

$
\boxed{\delta=i+e-A}
$

At minimum deviation the ray path is symmetric, so:

$
i=e,\qquad r_1=r_2=\frac A2
$

Snell's law at the first surface gives:

$
\mu=\frac{\sin i}{\sin(A/2)}
$

At minimum deviation, $\delta_m=2i-A$, so $i=(A+\delta_m)/2$. Therefore:

$
\boxed{\mu=\frac{\sin\left(\frac{A+\delta_m}{2}\right)}{\sin(A/2)}}
$

This is the exact minimum-deviation relation for a prism in air.

## 8. Thin-prism approximation

For a thin prism with small A and small deviation, use $\sin x\approx x$ and $\tan x\approx x$ when x is in radians.

The exact minimum-deviation formula becomes:

$
\mu\approx\frac{(A+\delta_m)/2}{A/2}
$

Hence:

$
\mu A\approx A+\delta_m
$

$
\boxed{\delta_m\approx(\mu-1)A}
$

This approximation is not suitable for a thick prism or large angles.

## 9. Magnifying power of a simple microscope

Let the object subtend a small angle $\alpha$ at the unaided eye when placed at the near point D. With the magnifier, let the final virtual image subtend angle $\beta$. For small angles:

$
\alpha\approx\frac{h}{D}
$

For final image at infinity, the object lies at the focal plane, so:

$
\beta\approx\frac{h}{f}
$

Therefore:

$
\boxed{M_\infty=\frac Df}
$

For the final image at the near point, the object is slightly inside the focal length. The lens equation gives the required object distance, and the angular ratio becomes:

$
\boxed{M_D=1+\frac Df}
$

## 10. Magnifying power of a compound microscope

The objective forms a real, inverted, enlarged intermediate image. Its linear magnification magnitude is approximately:

$
|m_o|\approx\frac L{f_o}
$

The eyepiece acts as a simple microscope. If the final image is at infinity:

$
M_e=\frac D{f_e}
$

Total magnifying power is the product:

$
\boxed{|M_\infty|\approx\frac L{f_o}\frac D{f_e}}
$

For the final image at the near point:

$
M_e=1+\frac D{f_e}
$

Thus:

$
\boxed{|M_D|\approx\frac L{f_o}\left(1+\frac D{f_e}\right)}
$

The final image is virtual and inverted relative to the original object. The formula uses the usual long-tube approximation; exact problems should use the lens equation for both lenses.

## 11. Magnifying power and length of an astronomical telescope

For a distant object, the objective forms an image at its focal plane. In normal adjustment, this intermediate image is at the eyepiece focal plane, so emergent rays are parallel and the final image is at infinity.

If object height subtends angle $\alpha$ at the objective and the intermediate image height is h:

$
\alpha\approx\frac h{f_o}
$

At the eyepiece:

$
\beta\approx-\frac h{f_e}
$

Therefore:

$
\boxed{M_\infty=-\frac{f_o}{f_e}}
$

The negative sign indicates an inverted image.

For normal adjustment, the separation of the lenses is the sum of their focal lengths:

$
\boxed{L=f_o+f_e}
$

If the final image is at the near point, the eyepiece lens equation gives:

$
\boxed{|M_D|=\frac{f_o}{f_e}\left(1+\frac{f_e}{D}\right)}
$

## 12. Lateral displacement through a parallel-sided slab

Let a ray enter a slab of thickness t at incidence i and refract inside at angle r. The emergent ray is parallel to the incident ray. The perpendicular distance between the incident ray and its translated emergent path is d.

From the geometry of the slab:

$
d=MN\sin(i-r)
$

where the distance travelled inside the slab is $MN=t/\cos r$.

Substituting:

$
\boxed{d=t\frac{\sin(i-r)}{\cos r}}
$

At normal incidence $i=r=0$, so $d=0$.

## Derivation checklist

- Use a clearly labelled ray diagram before writing a geometry proof.
- State the paraxial/small-angle approximation at the point where it is used.
- Insert signed distances only after the geometry is written.
- Keep intermediate images and their sign conventions explicit.
- Write the final relation as a boxed result; do not skip algebraic rearrangement.
