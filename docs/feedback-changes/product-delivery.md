# Feedback changes — Product delivery email

Tracked as post-sprint feedback at the user's direction; no new Jira ID assigned.

## Request and implementation

- Already completed by teammate (commit `6ffe82c`): footer email is `compassionateforall@gmail.com`; office hours are Monday–Friday, 10 AM–4 PM, with Saturday/Sunday closed and available via phone. Confirmed English and translated footer content and admin footer already include these changes.
- Updated saved `sec-hh-advantages` heading to **The Compassionate Home Health & Hospice Inc Advantage**.
- Removed `card-hosp-ab-6` (Pet Therapy Visits) from the saved `sec-hospice-above-beyond.cardIds` list. Retained the unreferenced card in the content library to keep this reversible. Remaining cards are automatically renumbered by the renderer.
- Updated saved Hospice contact phone to `(925) 425-7104`, email to `compassionateforall@gmail.com`, and fax to `(844) 361-1170`. Corrected the Welcome contact section's identical outdated details for consistency.
- Adjusted Header/Cards section headings to size relative to their heading column using container units, with a viewport-based fallback and natural word wrapping/hyphenation. This addresses the screenshot showing the final “e” of “Comprehensive” alone on its own line.

## Files modified

- `client/src/styles/components/modular/sections/HeaderCardsSection.css`: responsive heading sizing.
- `server/scripts/apply-delivery-feedback.js`: targeted CMS correction script, preview by default; `--apply` writes all changes and before/after snapshots to AppliedChange in one transaction. Preserves unrelated settings and existing colors, including compatibility with the CMS undo handler.
- `server/scripts/apply-delivery-feedback.test.js`: correction, preservation and repeatability checks.
- `docs/feedback-changes/product-delivery.md`: implementation and validation record.

## CMS application and deployment

Applied the script to the database configured by `server/.env` on December 8, 2026. A second preview returned `edits: {}`, confirming all targeted fields were corrected. The existing CMS change history contains the reversible before/after record under user **Feedback changes**. No database credentials or full CMS snapshots are committed.

To preview against another environment, run from `server/`:

```sh
node scripts/apply-delivery-feedback.js
```

To apply the reviewed changes, run with `--apply`. The script is repeatable and creates no additional audit record if nothing changes. The frontend CSS still requires the normal frontend deployment. No deployment or Git commit was performed.

## Validation

- `node --test server/scripts/apply-delivery-feedback.test.js`: 3 tests passed.
- `npm run build` in `client/`: passed; existing module/import bundling warnings remain.
- SectionLayouts and PublicPageTranslations suites: 22 tests passed.
- WelcomeTranslations suite cannot load because its existing `../../CardSection` import does not resolve; unrelated to this CSS/data change.
- `git diff --check`: passed.
- Browser visual check attempted with the IDE-provided Chrome CLI; its daemon timed out before opening a page. Desktop/mobile visual confirmation remains unverified.
- Left the pre-existing untracked `docs/sprint09/DT-718-faq-order.md` untouched.

## Suggested commit message

```text
fix: apply product delivery feedback to CMS content and headings

Correct agency heading and contact details, remove unavailable pet therapy
from Hospice, and size section headings to fit their columns.
Add a repeatable CMS update script with audit history and document feedback.
```
