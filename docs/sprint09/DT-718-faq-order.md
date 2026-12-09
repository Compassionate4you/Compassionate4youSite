# DT-718: Move FAQ above the map

Sprint: **09**

## Changes

- Render the Welcome FAQ immediately before the map, including existing CMS configurations, without reseeding data.
- Reorder a copy of the supplied sections, preserving the relative order of all other sections. Leave configurations missing either FAQ or map unchanged.
- Preserve FAQ content, map behavior, translations, and styling.
- Add DT-718 comments while preserving existing story comments.

## Files modified

- `client/src/components/modular/WelcomeSections.jsx`
- `client/src/components/modular/sections/__tests__/ReferenceContent.test.jsx`
- `docs/sprint09/DT-718-faq-order.md`

## Validation

- Targeted reference-content suite passed: 11 tests, including DOM ordering for previous, already ordered, separated, and missing-section configurations, plus existing content and translation checks.
- Preserve the original Sprint 08 fixture and adapt the reference-order expectation for this intentional change.
- Desktop/mobile visual checks were not performed. No styles changed.
