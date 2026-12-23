# Production launch readiness — 23 December 2026

Owner explicitly approved the final corporate/bilingual visual design and authorized verification, GitHub push and hosted GitHub Actions. The owner requests preparation for manual production launch, including indexing. Vercel, DNS, WordPress and Search Console remain owner-managed. The remaining content, rights, historical media and operational gates require evidence before public traffic is switched.

## Publication contract

The application implements all twelve pages. Arabic retains its original six URLs, and English uses `/en/`, `/en/about/`, `/en/services/`, `/en/contact/`, `/en/terms/`, `/en/privacy/`. The canonical origin is `https://pionexs.com`. SEO output is calculated from approved, implemented, published and indexable routes at that origin in production. Canonicals self-reference each approved URL, and reciprocal language alternates use only indexable equivalents. The generated sitemap uses the same set; robots references it when indexing is authorized. Preview remains noindex with an empty sitemap.

The current code intentionally returns Arabic 200/noindex and English 404 in actual production mode. Visual sign-off does not establish approval of the English legal/business wording or rights to publish the supplied hero. After the outstanding decisions are recorded, a reviewed release commit must enable `indexingAuthorized` in `src/config/publication.ts`, `contentApproved`, `published`, `indexable` and `translationApproved` for approved routes in `src/config/routes.ts`, and English `contentApproved` in `src/config/locales.ts`. Test actual production responses for all twelve routes before deployment. Environment variables alone cannot open these gates.

## Local release validation

Clean locked install, strict checks, 48 unit/component tests, asset integrity, optimized build and zero-vulnerability audit passed. With production environment values on the guarded build, all six Arabic pages returned 200/noindex, all six English pages returned 404/noindex, robots disallowed crawling, sitemap was empty and a representative legacy upload returned 404. An isolated temporary repository copy was built with all publication flags hypothetically enabled (no publication flags changed in the working repository). Actual loopback HTTP/HTML/XML confirmed all twelve indexable 200s, self canonicals at the primary domain, reciprocal ar/en alternates, twelve sitemap entries with matching alternates, robots sitemap link and true noindex 404s for unknown/developer routes. This fixture validates the implementation contract without granting publication rights or demonstrating a hosted production response.

Initial full browser sweep completed all 381 executions with two Chromium failures during concurrent work: header entrance opacity caused transient low contrast, and the direct fragment test observed the sculpture during its intentional transition. Removed header opacity animation while retaining its translation; the fragment test now checks target, chapter and settled state sequentially. Final strict checks and a build with the exact production environment passed; 18 repeated targeted checks passed across all three engines on a fresh server. The full production/development re-run and hosted Actions are tracked for the same release code.

## Fresh public migration evidence

Read-only retrieval of the live `sitemap.xml` and `page-sitemap.xml` on 23 December confirms the same six Arabic pages and three origin media references. The [URL register](PHASE_08_MIGRATION.csv) covers 17 observed mappings and the [media register](PHASE_08_MEDIA_MIGRATION.csv) covers 23 variants, of which six are WordPress tracking requests and do not require preservation as content assets. All fourteen recorded WordPress CDN image variants returned HTTP 200. Two direct upload references returned HTTP 200; `/wp-content/uploads/2025/06/IMG_5756-e1750710201570.jpg` returned 404 and requires a verified equivalent or documented retirement. Generic Python HTTP requests received 406 for HTML and sitemap paths; ordinary curl retrieved both sitemap XML documents and HEAD checks confirmed all 17 registered URL mappings end at HTTP 200. The six page URLs were direct 200 responses; host variants, slashless pages and the two existing sitemap aliases each redirected once. Historic URLs and uploads beyond public observations remain unverified.

Before cutover, export WordPress URLs, redirects, attachment metadata and all uploads, plus Search Console landing pages and backlink/history exports. Compare each against the register. Keep six exact page paths and three one-hop sitemap aliases; choose same-path storage or an approved exact permanent redirect per media asset. Validate actual image bytes/MIME and cache behavior, including CDN origin misses; no blanket homepage redirects. Preserve the WordPress installation and original uploads. Retain tracking pixels only in the inventory; the rebuilt site has no tracking integration.

## Vercel manual configuration

| Setting              | Value                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| Repository           | `OmarAlshehri1/pionexs-website`, reviewed green commit                                           |
| Framework / root     | Next.js / repository root                                                                        |
| Node                 | 24.x, actual version >=24.24.0 and <25                                                           |
| Install              | `npm exec --yes --package=npm@11.21.3 -- npm ci`                                                 |
| Build                | `npm exec --yes --package=npm@11.21.3 -- npm run build`                                          |
| Output               | Framework default                                                                                |
| Git deployments      | Disabled in `vercel.json`; manual deployment                                                     |
| Production variables | `SITE_ENV=production`, `APP_ORIGIN=https://pionexs.com`, `NEXT_TELEMETRY_DISABLED=1`             |
| Preview variables    | `SITE_ENV=preview`, `NEXT_TELEMETRY_DISABLED=1`; omit `APP_ORIGIN` to use validated `VERCEL_URL` |
| System variables     | Vercel-provided; enable automatic exposure in project settings                                   |

Keep the review deployment protected. No credentials or analytics variables are required. Deploy a reviewed release SHA manually when gates clear. Validate provider build versions, HTTPS, response headers, cache and CSP, all twelve server HTML routes, actual canonical and alternates, robots, sitemap, legacy redirects, unknown 404s, media, contact actions and physical devices. A production environment setting on the current guarded commit will not publish English or permit indexing.

## DNS and email preservation

Public DNS observation on 23 December found authoritative nameservers `elle.ns.cloudflare.com` and `keanu.ns.cloudflare.com`, apex Cloudflare proxy addresses `188.114.96.12`, `188.114.97.12`, `2a06:98c1:3120::7` and `2a06:98c1:3121::7`, MX `0 _dc-mx.e81e3f501b2b.pionexs.com.` resolving to `50.6.156.49`, and SPF `v=spf1 a mx include:websitewelcome.com ~all`. A default DKIM TXT selector responded. No DMARC TXT answer was observed. `mail`, `autodiscover` and `autoconfig` returned Cloudflare proxy addresses. These are observations and cannot reconstruct the private zone or origin records. Bluehost hosts WordPress (observed HTTP host-header); Bluehost registration does not establish DNS authority.

1. Export the complete actual Cloudflare zone and proxy statuses; export Bluehost DNS/hosting/mail settings as applicable. Record all record values, TTLs and priorities plus the real WordPress origin. Keep backups private. Confirm registrar nameservers and access. Leave nameservers at Cloudflare for the simplest web-only migration.
2. Verify mailbox inbound/outbound, SPF/DKIM/DMARC and client connection settings with Bluehost before changing web records. The SPF `a` mechanism changes its meaning when the apex changes. Confirm with the mail provider that the existing `mx` and include authorize the actual outbound sender, or obtain a separately approved SPF correction. Verify MX target and `mail`/autodiscover/autoconfig records do not depend on a changed apex or inappropriate proxy. Preserve all existing email records and unrelated records. Do not treat the public Cloudflare proxy IPs as rollback origin values.
3. After all gates clear, in Vercel Settings → Domains add `pionexs.com` and `www.pionexs.com`, set www to permanently redirect to the apex, and copy the exact project-specific A and CNAME values shown. If ownership verification is requested, add the exact displayed TXT record.
4. In the authoritative Cloudflare DNS dashboard edit only web records for `@` and `www` according to Vercel's instructions, using DNS-only initially. Remove conflicting old web A/AAAA or CNAME records at those two names only. If Bluehost becomes authoritative through a separately planned migration, use Domains → DNS → Edit to apply the same values there after copying the entire zone. Keep all mail/verification/service records, avoid nameserver changes for this launch, and preserve CAA or resolve certificate restrictions with the provider before cutover.
5. Verify Vercel domain configuration, certificates, apex and www HTTPS, permanent redirects preserving paths/query, DNS propagation and actual public application responses. Repeat inbound/outbound tests and check SPF/DKIM/DMARC results in received message headers. Check direct and legacy URLs, media and canonical sitemap. Submit sitemap only after correct indexability is verified. Keep WordPress and mail hosting active.

References: [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain), [Vercel DNS](https://vercel.com/docs/domains/managing-dns-records), [Bluehost DNS tab](https://www.bluehost.com/help/article/dm-guide-to-the-dns-tab-in-the-account-manager), [Bluehost MX records](https://www.bluehost.com/help/article/dns-management-how-to-modify-mx-records).

## Backup and rollback checklist

- Export a complete database dump, WordPress files, uploads, plugins, themes, configuration, redirects and server rules. Store encrypted outside Git with date/checksums; restore to an isolated environment and verify pages, files, forms and access.
- Export DNS zone and document old origin values, TTLs, Cloudflare proxy statuses, mail routing and certificates. Record before/after checks and retain credentials privately.
- Record a known-good deployment SHA, immutable URL and previous deployment in Vercel; test owner rollback access. Keep WordPress reachable at its old origin and available for recovery.
- Lower web TTL in advance if supported. Schedule cutover and confirm rollback operator/access. Restore the original authoritative web records and proxy settings if content, TLS, email, media, or indexing checks fail; allow for cached DNS. If only a new release is faulty, restore a previously validated public deployment. Verify old pages, media, contacts, mail and indexability after rollback.

## Blocking approvals and evidence

- Explicit Arabic factual/legal approval, registered entity form, statistics, credentials, contact/mail/map accuracy, old form replacement and policy alignment with actual processing.
- English translation review and publication authorization for all six routes, including legal and medical terminology and names.
- Public-use rights for approved local hero media, and legacy asset preservation/rights decisions. IBM Plex is licensed; original Shamel remains excluded.
- Complete URL/media history reconciliation, verified backup restoration and mail dependency checks. Actual protected hosted validation, physical devices and manual accessibility acceptance, target-host redirects/TLS and rollback remain owner-managed.

**Domain connection is blocked until these gates are evidenced and a correctly indexable, approved release is validated.** See [approval register](PRODUCTION_APPROVAL_REGISTER.md) and [deployment runbook](DEPLOYMENT_RUNBOOK.md).
