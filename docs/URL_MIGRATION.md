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

## Phase 07 actual local route mapping — 11 December 2026

Fresh ordinary Chrome retrieval of the public page sitemap still lists exactly the six content URLs below. Observed header/footer/page links exposed no additional content paths. A supplementary site:pionexs.com search returned no results; this does not prove that no historical/indexed URLs exist. Public search is not Search Console or a historical backlink export. A complete pre-cutover crawl/account export remains required.

| Existing path        | Implemented local destination | Current behavior                                                                           |
| -------------------- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| `/`                  | `/`                           | Arabic 200; approved threshold homepage retained                                           |
| `/about/`            | `/about/`                     | Arabic 200; complete source introduction, values, both founders, team and success partners |
| `/services/`         | `/services/`                  | Arabic 200; six actual family anchors and all 30 subservices; source page order retained   |
| `/contact/`          | `/contact/`                   | Arabic 200; verified direct channels, office/map/social; no fake form                      |
| `/1الشروط-والأحكام/` | Same exact slug               | Arabic 200; all source legal blocks retained                                               |
| `/1سياسة-الخصوصية/`  | Same exact slug               | Arabic 200; all source legal blocks retained                                               |
| `/sitemap.xml`       | `/sitemap.xml`                | 200 XML; empty while publication/indexing remain disabled                                  |
| `/page-sitemap.xml`  | `/sitemap.xml`                | Local one-hop 308 compatibility mapping                                                    |
| `/sitemap_index.xml` | `/sitemap.xml`                | Local one-hop 308 compatibility mapping                                                    |
| `/wp-sitemap.xml`    | `/sitemap.xml`                | Local one-hop 308 compatibility mapping                                                    |

Legal handling decodes the framework path parameter once, normalizes NFC, and accepts only the two exact leading-1 slugs. Decoded/encoded/decomposed input and unknown-path genuine 404s are tested. No double decoding or blanket redirect to home. Global links now resolve internally; homepage practice/footer links address stable `/services/#civil`, `#commercial`, `#criminal`, `#administrative`, `#medical`, `#personal` destinations.

English paths remain unavailable/404, with explicit Arabic-only implemented locale lists, false publication flags, no language switch, no English sitemap or hreflang. All Arabic routes remain preview noindex/nofollow; no production indexing or remote redirect/deployment/DNS/WordPress change occurred.

Legacy upload/CDN URLs (original logo, hero photo, about portraits and decorative WordPress images) remain a distinct migration obligation. Unconfirmed rights/person mapping prevent copying them automatically. The rebuilt UI uses approved original brand derivatives and text biographies without broken image placeholders; this does not authorize orphaning historic `/wp-content/uploads/` or CDN media at cutover. Inventory all media, approve rights/preservation/redirect destinations and verify coexistence/rollback before migration.

## Phase 08 verified migration preparation — 12 December 2026

Rechecked six live content pages with ordinary Chrome, their internal links, robots, sitemap index/page sitemap, and host/slash aliases. Detailed [17-row URL mapping](PHASE_08_MIGRATION.csv) and [23 observed media variants](PHASE_08_MEDIA_MIGRATION.csv) separate page routes from media and host behavior. Raw redirect chains: `artifacts/phase08/live-redirects.json`; sanitized SEO comparison: `seo-inventory.json`.

Live HTTP/non-WWW, HTTP/WWW and HTTPS/WWW Home requests each return 301 to HTTPS/non-WWW Home. Unslashed about/services/contact return permanent redirects to their trailing-slash form; the exact captured chain is authoritative. Live `/wp-sitemap.xml` and `/sitemap_index.xml` use **302** to `/sitemap.xml`; `/page-sitemap.xml` itself is 200. The local existing compatibility aliases intentionally use one-hop **308** to the generated sitemap. Local preview sitemap is empty, so it cannot replace the live sitemap before approved publication.

Retain all six exact paths and source purposes, Unicode/percent-encoded/NFD handling, current trailing-slash convention, genuine unknown/English 404s and one-hop sitemap aliases. Existing legal decoder is retained after actual route tests disproved a proposed simplification. Added double-encoded-alias 404 coverage. Do not canonicalize legacy legal slugs by removing their leading `1`.

The 23 media rows are observed URL variants, not 23 unique licensed originals and not a complete historical-media inventory. They include browser image/background/CDN variants and sitemap image loc entries. No file was downloaded into public/Git, assigned to a person or redirected without rights/source review. Preserve originals at the same paths through approved coexistence/storage, or approve exact equivalent destinations; unknown uploads must not be sent to Home. Copyright and domain cutover cannot be solved by a route-only CSV.

Before an approved launch, obtain authorized Search Console/backlink/WordPress exports and a complete media backup; reconcile historical URLs and query attachment routes, confirm cache/TLS/host behavior, test every mapping against the actual target hosting and retain a tested rollback. [Deployment/rollback runbook](DEPLOYMENT_RUNBOOK.md). Google migration reference: [site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes). No remote redirect, WordPress or DNS change was performed.
