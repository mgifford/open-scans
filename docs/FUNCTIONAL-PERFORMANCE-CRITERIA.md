# Functional Performance Criteria in Open Scans reports

Open Scans reports group findings by the **Functional Performance Criteria (FPC)**
in Chapter 3 of the U.S. Section 508 ICT Standards (36 CFR 1194.302). This
document records what those categories mean, which WCAG success criteria map to
them, and where the prevalence figures come from.

The codebase historically called these categories "Functional Performance
Specifications" (FPS). The standard's term is **Functional Performance Criteria
(FPC)**; the internal `FPS_*` names are retained for compatibility, but the
report UI now says FPC.

## Why the distinction matters

The FPC categories are **functional**, not medical or legal diagnoses. That is
especially important for vision:

- **Without Vision** means no functional vision: the person relies on a screen
  reader, braille, or another non-visual output. It is not a count of everyone
  who is legally blind.
- **Limited Vision** means usable but limited vision, including people who are
  legally blind but use magnification, larger text, or stronger contrast.
- Legal blindness (best-corrected acuity 20/200 or worse) is not the same as no
  functional vision. A person can be legally blind and still use magnification
  and benefit from contrast changes.

A contrast failure therefore maps to **Limited Vision**, not Without Vision.
People with no functional vision do not perceive the contrast difference; they
are affected by barriers such as missing alternatives, names, structure, and
keyboard access, which map to Without Vision separately.

## Categories, definitions and prevalence

Prevalence is national context, not a count of the people who will benefit from
a particular fix. Categories overlap, and the figures are not additive.

| FPC category | Functional meaning | Prevalence context | Source |
| --- | --- | ---: | --- |
| Without Vision (302.1) | No functional vision; screen reader, braille or other non-visual output. Legal blindness is not the same as no functional vision. | 0.21% — ~706,000 | CDC VEHSS 2024, blindness (best-corrected acuity ≤20/200) |
| Limited Vision (302.2) | Low vision with usable residual vision, including legally blind people who use magnification, and people with contrast-sensitivity or visual-field loss. | 1.89% — ~6,443,000 | CDC VEHSS 2024, impairment (20/32 to >20/200); acuity-based estimates exclude contrast-sensitivity and visual-field loss |
| Without Perception of Color (302.3) | Cannot distinguish some colour combinations; the barrier is colour-only coding, not luminance contrast. | 4.3% — ~14,500,000 | Approximate colour-vision-deficiency estimate (about 1 in 12 men and 1 in 200 women) |
| Without Hearing (302.4) | Deaf; audio content is not available without a non-audio alternative. | 0.3% — ~1,100,000 | Approximate deaf-population estimate |
| Limited Hearing (302.5) | Hearing loss that may require captions, transcripts or amplification. | 3.5% — ~11,900,000 | ACS 2023 hearing-difficulty estimate |
| Without Speech (302.6) | Cannot use speech or voice input effectively. | 0.5% — ~1,700,000 | Approximate speech-disability estimate |
| Limited Manipulation (302.7) | Limited hand, finger or fine-motor dexterity. | 2.2% — ~7,600,000 | ACS 2023 self-care difficulty (proxy) |
| Limited Reach and Strength (302.8) | Limited reach, strength or stamina. | 5.8% — ~19,600,000 | ACS 2023 ambulatory difficulty (proxy) |
| Limited Language, Cognitive, and Learning Abilities (302.9) | Cognitive, learning or language differences. | 4.7% — ~15,900,000 | ACS 2023 cognitive-difficulty estimate |

The ACS figures are self-reported disability-type estimates used as
approximations for functional categories; for example, ambulatory difficulty is
not the same as limited reach and strength. The CDC VEHSS estimates are
acuity-based and explicitly do **not** account for contrast sensitivity or
visual-field loss, so the Limited Vision count understates the group affected by
contrast rules.

## Mapping WCAG success criteria to FPC

The coarse "visual" disability label covers both blind and low-vision users, so
`scanner/rule-metadata.mjs` uses explicit SC-level mappings where the
distinction matters:

| WCAG SC | FPC categories |
| --- | --- |
| 1.4.1 Use of Color | Limited Vision; Without Perception of Color |
| 1.4.3 Contrast (Minimum) | Limited Vision |
| 1.4.6 Contrast (Enhanced) | Limited Vision |
| 1.4.11 Non-text Contrast | Limited Vision |
| 1.4.4 Resize Text | Limited Vision |
| 1.4.5 Images of Text | Limited Vision |
| 1.4.10 Reflow | Limited Vision |
| 1.4.12 Text Spacing | Limited Vision; Limited Language, Cognitive, and Learning Abilities |
| All other SCs | Fallback to the disability groups in `WCAG_SC_TO_DISABILITIES` and `DISABILITY_TO_FPS` |

The fallback is intentionally conservative: for example, 1.1.1 Non-text Content
still includes Without Vision because alternative text is a screen-reader
barrier, while the same rule also includes Limited Vision.

`getUserImpact()` uses the same mapping, so a contrast finding's fallback
description names Limited Vision rather than Without Vision.

## What the report shows

Each rule card's "Who is affected" section shows:

- the FPC label;
- the prevalence percentage and approximate U.S. count;
- the functional definition, including the legal-blindness/residual-vision
  distinction for the vision categories;
- a short note that these are functional categories, prevalence is context, and
  links to the FPC, CDC, ACS and colour-vision sources.

The section does not claim that every person in a category is affected by the
rule, that the categories are mutually exclusive, or that fixing the rule reaches
the stated population.

## Sources

- [U.S. Access Board, Section 508 Functional Performance Criteria 302](https://www.access-board.gov/ict/#302-functional-performance-criteria)
- [CDC Vision and Eye Health Surveillance System, 2024 modeled estimates](https://www.cdc.gov/vision-health-data/prevalence-estimates/vision-loss-prevalence.html)
- [U.S. Census Bureau, American Community Survey 2023, Disability Characteristics (S1810)](https://data.census.gov/table/ACSST1Y2023.S1810)
- [Colour Blind Awareness, colour blindness prevalence](https://www.colourblindawareness.org/colour-blindness/)

## Limitations

- Prevalence figures are national U.S. context, not local or global estimates.
- Categories overlap; do not add the percentages.
- ACS disability types are proxies for functional categories, not clinical
  measures.
- CDC VEHSS estimates are acuity-based and exclude contrast sensitivity and
  visual-field loss.
- The "without vision" count uses legal/acuity blindness as the closest
  available measure; it is not a direct count of people with no light
  perception.
- Mapping is a communication aid derived from WCAG and Section 508, not an
  official crosswalk; it is reviewed in tests but not audited by the Access
  Board.
