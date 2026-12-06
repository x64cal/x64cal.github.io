---
title: ECG Rhythm Trainer
date: 2026-12-04
summary: A free, open-source tool for learning to read ECG rhythm strips. Generated strips, quiz mode, and the tells behind every answer.
type: clinical
status: shipped
tags: [Open source, JavaScript, EMS]
---

A study tool I built for myself while prepping for EMT, then opened up for anyone learning to read rhythms. It draws a fresh strip, you call the rhythm, and it shows you the rate, P waves, PR, and QRS tells behind the right answer.

## What it does

- A quiz mode with a generated strip and four choices, a running score and streak, and a full breakdown after each answer
- No-repeat flow: a rhythm you call correctly drops out until you clear the deck, and a "Phone a paramedic" button gives one hint when you are stuck
- A reference mode with every rhythm, its strip, and what to look for
- Covers the core rhythms: normal sinus, sinus brady and tach, SVT, a-fib, a-flutter, V-tach, V-fib, and asystole

## How it's built

Every strip is generated from scratch, not a stored image. The waveform is built by placing P-QRS-T complexes on a timeline with per-rhythm rate, regularity, and shape, so no two questions look the same, like a real monitor. It is one HTML file, no framework, and it runs offline. It is a learning tool, not a medical device, and nothing in it is for clinical use.

**[Try it live](https://x64cal.github.io/ecg-trainer/)** · **[Source on GitHub](https://github.com/x64cal/ecg-trainer)**
