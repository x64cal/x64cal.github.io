---
title: CareChart
date: 2026-12-06
summary: An offline point-of-care charting demo for long-term care. ADLs on the Section GG scale, bowel and bladder, skin and turning, behaviors, therapy limits, and wheelchair details.
type: clinical
status: shipped
tags: [Open source, JavaScript, Nursing]
---

A charting demo I built from what I actually chart on NOC shifts as a CNA in long-term care. It's one HTML file that runs fully offline, with one placeholder resident, John Doe, so you can click through a whole chart without touching real data.

## What it does

- A unit census and a "needs attention this shift" board: who's due for a turn, a NOC round, fluids, or has gone 3+ days without a BM
- A full check-in form for new residents: diagnoses, allergies, code status, diet and liquid consistency, aids, emergency contact, mobility, wheelchair, therapy orders, precautions, and preferences
- ADLs and transfers on the Section GG scale (06 Independent down to 01 Dependent, plus refused and not attempted), from eating and dressing to chair-to-bed and car transfers, picking up an object, and wheeling 50 and 150 feet
- Bowel and bladder with the Bristol scale, skin checks with a q2h turning log, meal percentages, fluids, vitals with pain, and weights
- Behavior and mood charting with interventions and whether they worked
- PT, OT, and speech sessions against the ordered frequency, plus weight-bearing status, precautions, and limits
- Wheelchair details: type, cushion, footrests, anti-tippers, and how far the resident can go
- NOC rounds, shift notes, staff initials on every entry, print, and export

It's a demo, not a medical record system, and it isn't meant for real resident information.

**[Try it live](https://x64cal.github.io/carechart/)** · **[Source on GitHub](https://github.com/x64cal/carechart)**
