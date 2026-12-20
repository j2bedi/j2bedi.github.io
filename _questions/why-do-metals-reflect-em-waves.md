---
title: "Why does a metal reflect an EM wave?"
date: 2026-12-19
category: "Optics"
status: "investigating"
summary: "Driven electrons reradiate and cancel the transmitted wave — the retarded-field cancellation is now shown from the electron motion up. The bound-electron version is still owed."
tags:
  - reflection
  - Drude model
  - plasma frequency
  - skin depth
  - Fresnel
---

## The question

This one has been on my mind lately, even though I seemingly have an answer. The textbook story: the wave's electric field drives the metal's free electrons, the oscillating electrons reradiate, and the reradiated wave cancels the transmitted wave inside the metal while building up the reflected wave outside. Fine as a slogan. But I can't yet show it — starting from one electron's motion, with every phase accounted for, why the superposition comes out as reflection with a \(\pi\) phase flip instead of something else. Until I can, the answer hasn't sat right.

## The short version

Candidate answer, not yet earned: the force on an electron is proportional to the (classical) electric field, \(F = -eE\). In sinusoidal steady state the electron's displacement is exactly \(180^\circ\) out of phase with its acceleration, which makes the polarization point against the field, which makes the permittivity negative below the plasma frequency, which makes the refractive index imaginary — so the wave inside is evanescent, decays within a skin depth, and essentially all the energy comes back out as the reflected wave. The skeleton is there, and the retarded-field tie-in is now worked below; the bound-electron version is what this entry still owes.

## Physical setup

A plane wave at normal incidence from vacuum onto a flat, semi-infinite metal. Conduction electron density \(N\), each electron treated classically: charge \(-e\), mass \(m\), damping rate \(\gamma\) standing in for collisions. Fields \(\propto e^{-i\omega t}\) throughout (convention matters for phase signs, so I'm fixing it now).

## Assumptions

- Drude electrons: free, classical, local response — the polarization at a point depends only on the field at that point.
- No interband transitions. This is already wrong for copper and gold (their colour comes from interband absorption), so the model gets silver/aluminium right and copper's colour wrong. Noted under "Where it breaks".
- Steady state: the wave has been on forever. Turn-on transients are a separate question (see the free-electron displacement question).

## Derivation

Partial. What I can show, and what I still owe, kept separate.

The oscillator step. One electron in the field \(E = E_0 e^{-i\omega t}\):

\[ m\ddot{x} + m\gamma\dot{x} = -eE_0 e^{-i\omega t} \]

The force is proportional to the field, so the acceleration tracks \(-E\). Now the phase fact everything hangs on: for any sinusoidal motion \(x \propto e^{-i\omega t}\), \(\ddot{x} = -\omega^2 x\) identically — acceleration is exactly \(180^\circ\) out of phase with displacement, because taking two time derivatives of a sinusoid flips its sign (each derivative shifts the phase by \(90^\circ\); two of them make a half-cycle). So with \(\gamma = 0\) the displacement comes out in phase with \(E\) while the acceleration is antiphase to both. The polarization \(P = -Nex\) then points against \(E\): negative susceptibility. With damping and the ansatz \(x \propto e^{-i\omega t}\),

\[ \varepsilon(\omega) = 1 - \frac{\omega_p^2}{\omega^2 + i\gamma\omega}, \qquad \omega_p^2 = \frac{Ne^2}{\varepsilon_0 m} \]

Below \(\omega_p\) with \(\gamma \to 0\), \(\varepsilon < 0\), so \(n = \sqrt{\varepsilon} = i\kappa\) with \(\kappa = \sqrt{\omega_p^2/\omega^2 - 1}\). The Fresnel coefficient \(r = (1-n)/(1+n)\) then has \(|r| = 1\), and as \(\omega \to 0\), \(\kappa \to \infty\) and \(r \to -1\): total reflection with a \(\pi\) phase flip. Inside the metal the field decays over the skin depth \(\delta = c/\sqrt{\omega_p^2 - \omega^2} \to c/\omega_p\).

The reradiation derivation (added 2026-12-19). The Fresnel route uses boundary conditions; here is the mechanism instead. A plane sheet of driven electrons at depth \(z'\) radiates both ways, and its update reaches depth \(z\) delayed by \(|z-z'|/c\) — the 1D version of the \(ct\) shell. Summing every sheet's retarded field, with each electron driven by the total field at its own depth:

\[ E(z)=E_{\rm inc}(z)+\int_0^\infty \frac{i}{2k_0}e^{ik_0|z-z'|}\,k_0^2\chi\,E(z')\,dz' \]

This is the Ewald–Oseen extinction statement as an integral equation. Solved numerically at \(\omega=0.40\,\omega_p\), \(\gamma=0.02\,\omega_p\): the reradiated field inside stays \(\approx 1.0\,E_0\) at all depths while the total falls (\(0.78\to0.31\to0.13\to0.02\) at \(0,\delta,2\delta,4\delta\)), so transmission dies by cancellation, not absorption; the total matches the analytic evanescent wave to 1.6%; and the backward wave from the same integral gives \(r=-0.67-0.71i\), \(|r|=0.978\), matching Fresnel to under 1%. The phase is \(-134^\circ\) at this frequency — the \(\pi\) flip is the \(\omega\to0\) limit. The sign that puts the cancellation in transmission is the oscillator sign above: \(x\) in phase with \(E\), \(P=-Nex\) against \(E\), \(\chi<0\). Radiation reaction shifts the phase by only \(\omega\tau\approx3\times10^{-9}\) rad at optical frequencies (\(\tau\approx6.3\times10^{-24}\,\mathrm{s}\)), so the \(180^\circ\) is untouched.

<figure><img src="/assets/img/why-do-metals-reflect-em-waves/extinction-figure.svg" alt="Three panels: electron displacement and acceleration 180 degrees out of phase; reradiated and total field amplitudes versus depth in the metal; snapshot of the total field across the surface"><figcaption>Computed from the retarded-field integral at \(\omega = 0.40\,\omega_p\), \(\gamma = 0.02\,\omega_p\). A: one electron — displacement and acceleration exactly \(180^\circ\) apart. B: the reradiated field holds at \(\approx E_0\) with depth while the total field dies away; cancellation, not absorption. C: the same cancellation as a field snapshot.</figcaption></figure>

Still owed:

- The bound-electron version: add a restoring force (\(\omega_0 > 0\), Lorentz oscillator) and show the phase flips through resonance — same machinery, and it connects this entry to ordinary refraction and to the AR-coating entry.

## Physical interpretation

Tentative picture: reflection is reradiation with the phases arranged against transmission. The electrons are driven in step by the incident field; their reradiated fields, delayed by the \(ct\) propagation of field updates, add up to a wave that exactly cancels the incident wave inside the metal and reinforces outside it. The \(\pi\) flip is the surface behaving like a node for the tangential electric field. Energy isn't absorbed (in the \(\gamma = 0\) limit) — it never really gets in, beyond the evanescent tail within a skin depth.

## Checks and limiting cases

- \(\omega \to 0\): \(r \to -1\), perfect conductor limit. ✓ from the formula above.
- \(\omega \gg \omega_p\): \(\varepsilon \to 1\), the metal should go transparent. Alkali metals do become transparent in the ultraviolet — good sign, want the numbers.
- Copper numbers: \(N \approx 8.5 \times 10^{28}\,\mathrm{m^{-3}}\) gives \(\omega_p \approx 1.6 \times 10^{16}\,\mathrm{rad/s}\) and \(\delta \approx 18\,\mathrm{nm}\) at optical frequencies. Visible light sits well below \(\omega_p\), so strong reflection is expected — but Drude alone predicts a silvery metal, and copper is not silvery. That's the interband hole in the model.
- With \(\gamma > 0\): \(|r| < 1\) and the missing energy is absorption in the skin layer. Check \(|r|^2 + A = 1\) with \(A\) from the damped formula.

## Where it breaks

- Interband transitions: copper and gold colours, and any frequency near a bound-electron resonance, need Lorentz terms added to \(\varepsilon(\omega)\).
- Nonlocal response: when the skin depth or film thickness approaches the electron mean free path, "polarization depends only on the local field" fails.
- The steady-state assumption hides the turn-on: how the reflected wave builds up in the first few cycles is the free-electron question's territory, not this entry's — but the two have to agree where they overlap.
- Rough or oxidised surfaces: real mirrors are not the flat semi-infinite idealisation.

## Conclusion worth remembering

One-liner, with the reradiation derivation now shown below: a metal reflects because its driven electrons reradiate a wave that cancels transmission, and the sign works out because displacement sits \(180^\circ\) from acceleration, making \(\varepsilon\) negative below \(\omega_p\). The cancellation is now shown from the retarded fields, not just boundary conditions; I'll promote this to "resolved" when the bound-electron version is in and the whole thing sits right.

## References

- Griffiths, EM waves in conductors — to work through alongside this.
- Hecht, Optics, on metallic reflection and complex refractive index — to check the phase conventions against.
- Jackson, on dispersion and the Ewald–Oseen extinction theorem — to find the reradiation derivation.
