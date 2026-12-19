---
title: "How does a gas dynamic laser get its inversion?"
date: 2026-12-19
category: "Optics"
status: "open"
summary: "No discharge and no pump lamp, just hot gas through a nozzle. I want the mechanism and the numbers for how that inverts a population."
tags:
  - lasers
  - gas dynamics
  - CO2 laser
  - population inversion
---

## The question

Another one that didn't bother me a lot — writing it down now so I can do it properly later.

A gas dynamic laser (the CO2 kind) gets population inversion without a discharge and without optically pumping anything. You heat the gas, blow it through a supersonic nozzle, and it lases at 10.6 µm. I sort of know the slogan — "the expansion cools the gas faster than the upper level can relax" — but I can't yet show it. I want the mechanism and the maths: which temperatures, which relaxation times, and why the inequality goes the right way.

## The short version

Not there yet. The picture I believe: heating populates vibrational levels thermally; the supersonic expansion drops the translational temperature very fast; the upper laser level's vibrational energy relaxes slowly, so it stays populated, while the lower level empties quickly. Hot upper level, cold everything else = inversion. Every clause of that needs numbers.

## Physical setup

A reservoir of hot CO2/N2 gas (stagnation temperature around 1400 K, I think — to confirm) expanding through a nozzle to Mach numbers of a few, then flowing through an optical cavity across the flow direction. N2 is there as an energy reservoir: its vibrational quantum is nearly resonant with the CO2 upper laser level (001), so collisions hand the energy over.

## Assumptions

To pin down. Probably:

- Isentropic expansion through the nozzle (no shocks until downstream).
- Vibrational modes can be assigned their own "vibrational temperatures" that lag behind the translational temperature.
- Flow through the cavity is fast enough that fresh inverted gas keeps replacing spent gas.

## Derivation

Not done. The maths I want to be able to do:

- Nozzle expansion: from isentropic relations,

\[ \frac{T_0}{T} = 1 + \frac{\gamma - 1}{2} M^2 \]

  get the translational temperature drop for Mach 3–5 and the expansion timescale (nozzle length over flow speed).
- Vibrational relaxation: Landau–Teller relaxation times \(p\tau\) for the CO2 upper and lower laser levels and for N2, and the condition that the expansion time sits between them — faster than the upper level relaxes, slower than the lower level does.
- Rate equations for the level populations along the flow, and from them the small-signal gain. Even an order-of-magnitude gain would satisfy me for a first pass.

## Physical interpretation

Tentative picture: it's a race between cooling and relaxing. The expansion wins the race against the upper level's relaxation but loses against the lower level's, and that split decision is the inversion. The laser is basically a heat engine that pays out its energy as light instead of shaft work.

## Checks and limiting cases

To check later:

- If the expansion were infinitely slow, everything stays in equilibrium and there should be no inversion — does the maths say that?
- Why does adding a little H2O or He help (faster lower-level relaxation)?
- Why does the stagnation temperature need to be so high — what sets the threshold?

## Where it breaks

The clean picture ignores shocks in the flow, boundary layers at the nozzle walls, and the cavity mirrors sitting in a supersonic stream. Also "vibrational temperature" is a fiction when populations aren't Boltzmann-distributed — I want to know how much that matters.

## Conclusion worth remembering

Nothing solid yet. The slogan I have: cool the gas faster than the upper level can follow, but slower than the lower level can. Turning that slogan into inequalities with numbers is the actual work.

## References

- A laser physics text with a gas-dynamic laser section (Siegman? — to check).
- Anderson's work on gas dynamic lasers — to find and read.
