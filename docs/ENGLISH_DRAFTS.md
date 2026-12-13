# English content and publication boundary

The owner explicitly authorizes **complete English rendering for local and staging review** across all six pages. Arabic remains default and authoritative. Display name **PIONEERS law & healthcare** is approved; registration, company terminology and legal translations remain unapproved.

Server-only `src/content/localized.ts` adapts the source-backed home/practice drafts and `secondary.draft.json`. `src/content/ui.ts` supplies navigation, footer, labels and recovery text. All six English pages use the same server-first section components as Arabic. Draft imports remain restricted in authored route/component layers; the central adapter is the deliberate review boundary.

| Arabic               | English review  |
| -------------------- | --------------- |
| `/`                  | `/en/`          |
| `/about/`            | `/en/about/`    |
| `/services/`         | `/en/services/` |
| `/contact/`          | `/en/contact/`  |
| `/1الشروط-والأحكام/` | `/en/terms/`    |
| `/1سياسة-الخصوصية/`  | `/en/privacy/`  |

Native AR/EN links preserve the equivalent page and reload the root document so language/direction are correct. The proxy derives locale from the actual URL, overriding supplied locale headers. English review is available only outside actual production; production recovery falls back to available Arabic. No English page becomes publicly approved through a review-availability flag.

`en.contentApproved`, every English route's `translationApproved`, route publication/indexability and the global indexing authorization remain closed. Review output has noindex headers/meta, empty sitemap and no canonical/hreflang. Future approval requires coordinated environment, locale, route, translation and indexing gates; reciprocal alternates include only genuinely approved implemented pages. Do not enable indexing by changing only a Vercel variable. Follow [deployment runbook](DEPLOYMENT_RUNBOOK.md) and the final review before release.

The complete paired [bilingual register](BILINGUAL_REVIEW.md) includes legal provisions, services, metadata and interface strings. Regenerate with `scripts/render-translation-review.mjs`; offline HTML is `artifacts/final-bilingual/drafts/index.html`. It is a review artifact, not a publication approval.

Preserve `inf@pionexs.com`, telephone, source address, 800+/200+/8+ and all 30 service descriptions. Partner names remain Arabic pending approved transliteration. Unusual source water-damage wording remains in its published criminal category. Owner review is needed for biographies/qualifications, claims, English address and registered entity form. Legal/privacy wording needs specialist approval and operational accuracy review before public publication. No new contact form, unverified hours, person, credential or English legal entity has been invented.
