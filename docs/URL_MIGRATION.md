# URL preservation and migration register

Observed 11 December 2026. Proposed default: retain Arabic at the existing unprefixed paths and trailing slashes; introduce `/en/` only after approved translations. No redirect is implemented in Phase 01.

| Existing path (decoded for readability) | Verified behavior                              | Proposed destination / action                                                                |
| --------------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `/`                                     | 200, canonical self                            | Keep `/`, Arabic homepage                                                                    |
| `/about/`                               | 200, canonical self                            | Keep exact path and purpose                                                                  |
| `/services/`                            | 200, canonical self                            | Keep exact path and six service families                                                     |
| `/contact/`                             | 200, canonical self                            | Keep exact path and contact purpose                                                          |
| `/1الشروط-والأحكام/`                    | 200; canonical uses percent-encoded equivalent | Keep exact path initially; legal rewrite requires content review                             |
| `/1سياسة-الخصوصية/`                     | 200; canonical uses percent-encoded equivalent | Keep exact path initially; preserve policy meaning pending review                            |
| `/sitemap.xml`                          | 200, AIOSEO sitemap index                      | Preserve useful endpoint or one-hop permanent redirect to approved generated sitemap         |
| `/sitemap_index.xml`                    | Ordinary Chrome arrived at `/sitemap.xml`      | Preserve compatibility; exact old redirect status was not captured                           |
| `/wp-sitemap.xml`                       | Ordinary Chrome arrived at `/sitemap.xml`      | Preserve compatibility; exact old redirect status was not captured                           |
| `/page-sitemap.xml`                     | 200 XML inspected; six exact page entries      | Preserve or one-hop permanent redirect to generated sitemap; recheck XML list before release |

The leading `1` is part of the actual legal-page slugs. Do not “clean” it away without explicit mapping and a permanent redirect. Percent-encoded and decoded paths denote the same intended Unicode resource; test Unicode normalization, percent-encoding and trailing-slash behavior without double encoding or loops.

Future English counterparts (proposed, unpublished): `/en/`, `/en/about/`, `/en/services/`, `/en/contact/`, `/en/terms/`, `/en/privacy/`. Publish only translated, reviewed routes; do not add empty English pages or emit hreflang to unavailable pages. Root remains Arabic, avoiding unnecessary `/ar/` migration. If owner later chooses `/ar/`, enumerate every old Arabic path to its exact new equivalent before approval.

## Migration procedure

1. The public page-sitemap XML was inspected and its six loc entries match this register. Revalidate before release; ask for Search Console/analytics exports when access is authorized to find additional historical/backlinked URLs. No such account access is currently claimed.
2. Capture pre-migration statuses, canonical/robots/meta/schema, meaningful content and internal links. Keep source HTML/media evidence outside Git where restricted. Preserve valuable media URLs or map them individually; a hostname cutover must not silently orphan WordPress uploads.
3. Add exact old→new permanent redirects only where needed (301/308 according to hosting capability). One hop, no chains/loops, no blanket redirect of unknown pages to home. Genuine unknown URLs return 404/410 as appropriate.
4. Test every row on the production build: status, Location, final destination, language, canonical, internal links and sitemap membership. Use the production origin in approved production canonical URLs; never preview origin by accident.
5. Preserve the old deployment/redirect configuration and a rollback procedure. Homepage-only preview must not replace the six-page live site. Full production migration waits until retained pages are available or an explicitly approved safe routing arrangement exists.
6. After owner-approved cutover, verify HTTPS/host variants, remove production noindex, submit sitemap via authorized Search Console and monitor crawl errors, indexed pages and search landing pages. Compare weekly for at least four weeks; keep redirects long term and at least one year where feasible.

No DNS/deployment/redirect changes or push occurred during discovery.

## Phase 02 route status

The exact six Arabic paths and proposed English equivalents are centralized in src/config/routes.ts. Only the local root foundation is implemented; all publication flags remain false. Other pages return genuine 404s rather than misleading placeholders. This is safe for local foundation work and **not** a production migration state. Empty generated sitemap and forced noindex keep the study unpublished. No redirect rules or existing URL changes were introduced; retaining WordPress pages/media remains a separate release gate.

## Phase 03 navigation policy

The local root opening is implemented but unpublished. `navigationHref` uses `/` for it and exact existing https://pionexs.com destinations for unrebuilt global/legal routes. No fake local pages, broken section anchors or English navigation. Only introduction/contact anchors exist. Six-page register, false publication flags, empty sitemap and noindex remain intact. No redirect, WordPress/media, DNS or migration changes occurred; live-page preservation remains a release requirement.
