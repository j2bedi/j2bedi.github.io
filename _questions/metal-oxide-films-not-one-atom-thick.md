---
title: "Why aren't metal oxide films one atom thick?"
date: 2026-12-19
category: "Solid state"
status: "open"
summary: "Native oxides grow to nanometres, not a monolayer. I want the diffusion story for why they grow at all, and why they slow down."
tags:
  - oxidation
  - thin films
  - diffusion
  - Cabrera-Mott
---

## The question

This one didn't bother me a lot, I just want it written down so I can come back and actually do it properly.

When a metal sits in air it grows an oxide film. My naive expectation: the first layer of oxygen atoms reacts with the surface metal atoms, and then... that's it? The surface is covered, everything underneath is sealed off, film is one atom thick. But real native oxides are a few nanometres thick — tens of atomic layers — and at high temperature oxide scales can grow to microns. So something keeps the reaction going through the film that already formed, and something else eventually slows it down. I want both halves of that story, with the maths.

## The short version

I don't have this yet. The direction I believe in: growth is controlled by diffusion through the oxide itself — ions (and electrons) moving through the film — not by the surface reaction. That's the mechanism I need to make quantitative.

## Physical setup

A flat metal surface in oxygen. Oxide film of thickness \(x\) growing on it. Two interfaces: metal/oxide and oxide/gas. For the film to thicken, either metal ions travel outward through the oxide to meet oxygen at the outer surface, or oxygen travels inward, or both. Electrons also have to get across somehow, or charge piles up and stops everything.

## Assumptions

Not pinned down yet. Candidates I expect to need:

- The oxide is a uniform, compact layer (no cracks or pores — probably wrong for iron, right-ish for aluminium).
- One species dominates transport.
- Interfaces react fast compared to transport through the film, so diffusion is the bottleneck.

## Derivation

Not done. The maths I want to be able to do:

- Wagner's parabolic law: if growth is diffusion-limited, flux through the film goes like \(1/x\), so \(\mathrm{d}x/\mathrm{d}t \propto 1/x\) and

\[ x^2 = k_p t \]

  Derive \(k_p\) from Fick's law plus charge neutrality (ion and electron fluxes coupled), not just quote it.
- Cabrera-Mott for thin films at low temperature: electrons tunnel through the film and set up a potential of order a volt across it; the resulting field \(E \approx V/x\) drives ions over barriers. Show how that gives a self-limiting thickness of a few nm and an inverse-logarithmic growth law.
- Numbers: limiting thickness for aluminium at room temperature, and the crossover between the Cabrera-Mott and Wagner regimes.

## Physical interpretation

Tentative picture: the first oxide layer doesn't passivate the metal because it's not a perfect wall — ions can hop through it and electrons can tunnel through it. But every new layer makes the trip longer and the driving field weaker, so growth chokes itself off. Thickness is a transport story, not a chemistry story.

## Checks and limiting cases

To check later:

- Does the parabolic law reduce to linear growth when the film is very thin (interface-limited)?
- Room-temperature aluminium: does Cabrera-Mott actually land at 2–5 nm with sane numbers?
- Noble metals (gold, platinum): why almost no film at all — thermodynamics or transport?

## Where it breaks

The compact-film picture fails when the oxide cracks or flakes (iron rust, Pilling–Bedworth ratio far from 1), and probably for porous or hydrated films. Also at some point "diffusion through a solid" stops being the right language for a film only a few atoms thick — I want to know where that crossover is.

## Conclusion worth remembering

Nothing solid yet. The one line I have: the film keeps growing because the oxide is a leaky barrier, and it slows down because the leak gets harder as it thickens. The rest is maths I still owe.

## References

- Cabrera & Mott (1949) on the theory of oxidation of metals — to read.
- Wagner's oxidation theory — to read.
- A solid-state / materials text on oxidation kinetics — to find.
