# English draft review scope

The owner authorizes translation preparation, not publication. English display naming **PIONEERS law & healthcare** is approved; all translated company prose remains unapproved.

Implemented draft records:

- `src/content/en/home.draft.ts`: hero/introduction, three values, published rationale, four process steps and closing CTA narrative, translated from the Arabic homepage source.
- `src/content/en/practice.draft.ts`: six practice families, homepage descriptions and all 30 published services. Unusual water-damage wording remains in the source criminal category with an explicit review note.

Records carry `locale: en`, `status: draft`, source URL and `productionConfirmationRequired: true`. No public route imports them; ESLint restricts draft imports into routes/components, English content availability is false, and there are no `/en/` pages or English sitemap/hreflang entries. The foundation's neutral English type-study sentence is a specimen, not a translated company claim.

Proposed navigation translations for review: Home / About us / Our services / Contact us; Terms and conditions / Privacy policy. Preserve the approved brand name as supplied. Telephone numbers, the published `inf@pionexs.com`, statistics (800+, 200+, 8+ years) and source address must not be altered or extrapolated during translation. Exact registered English naming, an English street-address rendering, and English transliterations of partner names require owner review; they are not invented here.

Detailed about biographies, contact form labels/validation and legal notices require a later page-specific bilingual/legal review before those pages can become English production content. The Phase 02 draft records establish the homepage/services translation architecture; they are not an assertion that the entire six-page site has approved English coverage. Retain the Arabic source inventory as the factual baseline and review any shortening or terminology changes before publication.

## Phase 07 complete review draft

All six source pages and shared navigation/footer now have paired English drafts in [BILINGUAL_REVIEW.md](BILINGUAL_REVIEW.md), 151 review rows including complete legal provisions and proposed metadata. Source records: `src/content/en/home.draft.ts`, `practice.draft.ts`, and `secondary.draft.json`. Regenerate with `scripts/render-translation-review.mjs`; the additional readable HTML review is ignored at `artifacts/phase07/drafts/index.html`, opened directly as a local file. It is a review document, not an English app route. No production component imports draft data.

Partner names remain Arabic pending approved transliteration; biographies/qualifications/experience counts need owner confirmation. Legal translations require specialist review and are not approved legal documents. Privacy/terms retain differing source identity names and unverified processing provisions. Locale helpers cover RTL/LTR, route paths and availability; explicit implemented locales list Arabic only. English app routes/templates remain unavailable until approved translation and implementation, not merely a language-switch toggle. Production metadata/alternate/sitemap guards remain closed.
