# Technical SEO audit and strategy

Public audit: 11 December 2026; six primary HTML pages, robots and sitemap index, using Chrome and public extraction. No Search Console, analytics, rank tracking, search-volume research or field CWV access is claimed.

## Observed baseline

| URL                  | Published title                                              | Canonical / language          |
| -------------------- | ------------------------------------------------------------ | ----------------------------- |
| `/`                  | شركة محاماة في الطائف - مكتب رواد القانون والصحة للمحاماة    | Self; Arabic document         |
| `/about/`            | مكتب محاماة في الطائف – من نحن \| رواد القانون والصحة        | Self; Arabic document         |
| `/services/`         | خدمات قانونية في الطائف \| مكتب رواد القانون والصحة للمحاماة | Self; Arabic document         |
| `/contact/`          | تواصل مع مكتب محاماة في الطائف - رواد القانون والصحة         | Self; Arabic document         |
| `/1الشروط-والأحكام/` | الشروط والأحكام - Pioneers law and healthcare website        | Encoded self; Arabic document |
| `/1سياسة-الخصوصية/`  | سياسة الخصوصية - Pioneers law and healthcare website         | Encoded self; Arabic document |

Descriptions exist on all six. Home/about/services/contact descriptions refer to Taif and the actual legal offering; legal-page descriptions are long excerpts of their policy content. Home description is: “مكتب رواد القانون والصحة شركة محاماة في الطائف يقدم خدمات قانونية تشمل القضايا التجارية والمدنية والجنائية والطبية،مع فريق متخصص يوفر استشارات قانونية احترافية.” Future metadata must preserve factual meaning and receive editorial review.

No hreflang was observed on the six pages. Main page directives include `max-image-preview:large`, with no observed page-level noindex. This establishes publicly crawlable signals, not actual Google index inclusion. Canonicals use HTTPS/non-www. Host variant behavior was not exhaustively tested.

Home H1 is `home`, with an additional H1 for the closing company heading in extracted content; about H1 is `About`; services H1 is `services`; contact has no H1 in the inspected DOM. Some headings were temporarily empty in `innerText` while source text remained in animation-hidden descendants. Future pages need meaningful Arabic H1, ordered semantic headings and no dependency on reveal code for readability.

Open Graph/Twitter metadata and image references exist. Main OG type is `article` even for corporate landing pages; `og:locale` is `ar_AR`, site name is “Pioneers law and healthcare website - law,” and Twitter uses `summary`. Propose appropriate website metadata, reviewed Arabic regional locale and original share art after naming/asset approval. Do not expose unrelated mockups as share images.

AIOSEO JSON-LD is present: BreadcrumbList, Organization, WebPage and WebSite. Home Organization/WebSite name is **Welcome** and description **law**, a material identity defect. No fabricated ratings should replace it. Portraits and some logo images have empty alt; a logo alt elsewhere contains a keyword phrase. Future alt describes the image/person where verified and avoids keyword stuffing.

Navigation is crawlable, but the footer email href is malformed (`https://inf@pionexs.com/`) and an isolated punctuation link points to the developer domain within copy. Practice links all target services. Correct link mechanics without silently changing the underlying email address or contractual credit.

`robots.txt` returned 200 and generic `Allow: /`, Cloudflare content signals and named AI-crawler restrictions, without a Sitemap line in the observed response. These crawler-specific restrictions are not a generic Googlebot block. Direct reads of sitemap aliases returned 403, whereas ordinary Chrome reached `/sitemap.xml` successfully. Its index references `page-sitemap.xml` with six URLs. Do not bypass restrictions; preserve current search accessibility and verify final robots/sitemap responses in the actual hosting environment.

Publicly observable cost: Elementor/WordPress scripts and icon fonts, many declared Roboto/Almarai faces, WordPress/CDN media, animation-hidden text and a tracking pixel. These are optimization candidates, not measured causes of poor field CWV. No Lighthouse score or field metric was measured.

## Proposed implementation

- Retain current Arabic URLs per [URL_MIGRATION.md](URL_MIGRATION.md). Use a centralized typed route map for navigation, canonical, sitemap, alternate locales and breadcrumbs; never derive URLs from ad hoc translated strings.
- Render essential content, links and one meaningful H1 on the server. Decorative WebGL is never the only carrier of brand meaning, service names or contact information.
- Centralize per-page localized title/description, canonical origin, language/direction and share metadata. Escape JSON-LD safely, including `<` in serialization; accept only reviewed typed content, no arbitrary HTML.
- Initially Arabic only. Publish `/en/` counterparts after approved translation. Then emit reciprocal `ar`/`en` hreflang for existing equivalent pages, self entries and a deliberate `x-default` where appropriate. Do not point alternates at redirects or nonexistent routes.
- Generate XML sitemap from public canonical 200 routes only, with truthful modification dates. Robots should reference it. Exclude previews, unpublished translations, API endpoints and redirects.
- Preview: access protection where supported plus `X-Robots-Tag: noindex, nofollow` and page robots metadata. Do not rely on robots disallow alone to prevent indexation; crawlers must be able to see noindex unless access is denied. Production configuration must assert indexable pages and correct origin before release.
- Use Organization/LegalService data only from verified visible information: approved display name, site URL, telephone and adequately verified address fields. Exclude registration, hours, geo coordinates, ratings, reviews, prices and service-area expansions unless verified. Do not create separate office entities for an uncertain map label.
- Add BreadcrumbList to applicable nested pages, with real URLs and visible breadcrumbs. Avoid a meaningless homepage-only breadcrumb solely for schema volume.
- Keep name/address/phone consistent with verified Taif presence. Future Arabic/English content should answer actual service questions and local intent naturally, with no invented outcomes, keyword stuffing or duplicate thin location pages.

## Release and monitoring

Validate raw HTML with JS disabled, heading order, canonical singularity, metadata, reciprocal hreflang where published, JSON-LD parsing and Schema.org/Google validation. Not every valid LegalService property produces a Google rich result. Crawl all internal links and migration rows in preview; then recheck production headers, robots and sitemap after authorized cutover. Obtain authorized Search Console verification without assuming the public verification token grants account access. Submit sitemap and monitor coverage, redirects/404s and landing-page performance against a recorded baseline.

Sources: [production](https://pionexs.com/), [sitemap](https://pionexs.com/sitemap.xml), [robots](https://pionexs.com/robots.txt), [Google localized versions guidance](https://developers.google.com/search/docs/specialty/international/localized-versions), [Google site migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

## Phase 02 implemented foundation

Typed site/locale/route configuration, validated origin, metadata builder, future canonical/approved-alternate helpers, safely serialized Organization data utility, Next robots/sitemap endpoints, Arabic HTML language/direction and semantic server output are implemented. The foundation study has truthful design-study title/description and OG identity; it does not claim to be the published homepage. No placeholder share art, reviews, invented business properties or company schema are emitted for this design-system route.

All route publication flags are false, English approval is false, every matched document response is X-Robots-Tag noindex/nofollow, metadata is noindex/nofollow, robots disallows crawling and sitemap contains no URLs. Canonical/hreflang are omitted for unpublished output instead of pointing previews at themselves or unimplemented translations. Publication flags are an explicit future release change, not inferred from NODE_ENV. Unit tests validate unsafe-origin rejection and unpublished canonical/alternate exclusion; all three production browser engines confirm headers/HTML, empty sitemap and 404 for English/unimplemented pages and development specimen. Essential identity/prose remain visible with JavaScript disabled.

The root preview is implemented; the original about/services/contact/legal paths are registered but intentionally not implemented in Phase 02. No URLs were migrated or redirects deployed. Retaining all six pages/media is still mandatory before production cutover. No rankings, indexing outcomes or Search Console access are claimed.

## Phase 03 preview status

The root now has truthful source-backed company/service opening metadata via homeMetadata, retaining forced noindex/nofollow, empty sitemap and robots disallow. No English/canonical/alternate/public company schema is newly published. Unrebuilt global/legal links go to verified live URLs, while local missing pages remain genuine 404s. This routing policy is for local review and does not authorize a homepage-only replacement or redirect plan. All publication/security regression checks pass across three engines.

## Phase 05 implemented evidence — 11 December 2026

The complete homepage now exposes all original Arabic sections/footer through server HTML with one H1 and semantic section headings. No English draft import, invented schema, canonical migration or extra sitemap URL. Preview noindex/nofollow, empty sitemap, robots and real 404/development-specimen guards pass production tests. Legacy secondary/legal links retain exact existing destinations. Homepage completion alone does not satisfy production preservation of all six live pages/media.

## Phase 06 implemented evidence — 11 December 2026

Motion enhances complete server HTML; one H1, semantic Arabic sections, exact published figures/descriptions/contact/footer destinations remain. No character-split Arabic, hidden counter values, fake schema, English publication, canonical/redirect migration or new sitemap URL. Native fragment links/history, preview noindex, empty sitemap and genuine 404s pass production checks, including the new guarded motion tool. Secondary pages/media still require complete preservation under an approved production plan.

## Phase 07 implemented route SEO

All six exact Arabic paths now resolve locally with unique titles/descriptions/Open Graph data and semantic headings; legal leading-1 slugs are preserved. Secondary pages emit minimal nonce-authorized WebPage JSON-LD only, without invented business facts. Canonical/alternate helpers require implemented locale, approval and publication; none are emitted for this unpublished preview. Current robots/noindex remain enforced and sitemap empty. Future sitemap eligibility additionally requires explicit indexing authorization and approved, implemented, published/indexable entries. English/draft paths remain real 404s with no switch, sitemap entry or hreflang. Local legacy sitemap aliases redirect in one 308 hop to `/sitemap.xml`. Full Search Console/backlink/media migration reconciliation remains a release gate; six observed sitemap pages do not prove every historic URL is known. See [Phase 07 review](PHASE_07_REVIEW.md) and [migration](URL_MIGRATION.md).
