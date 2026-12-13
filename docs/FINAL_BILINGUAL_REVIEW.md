# Final corporate and bilingual review

13 December 2026, Asia/Riyadh. **Local review only; owner visual approval pending.** Preserve all 46 hosted baseline commits. Do not push, redeploy, authenticate with Vercel, change DNS/WordPress/Search Console or enable indexing. Earlier Phase 09A authorization is superseded for these changes.

Local production preview: <http://127.0.0.1:3100/> and <http://127.0.0.1:3100/en/>. Run the pinned project-local Node 24.24.0/npm 11.21.3 environment through `scripts/npm.sh`; install with `npm ci`, build with `npm run build`, and start Next on port 3100 with `SITE_ENV=test` and `APP_ORIGIN=http://127.0.0.1:3100`. This is a production **build** running in a review environment, not authorization for production publication.

## Implemented experience

Six Arabic URLs remain intact. Six English counterparts render full content on the server, using shared server-first sections, localized metadata, labels, errors and footer. Native desktop/mobile AR/EN links preserve the equivalent page and refresh the root document's language/direction. No mechanical mirroring of the right sculpture. The [206-pair bilingual register](BILINGUAL_REVIEW.md) covers source copy, services, legal provisions, metadata and UI. English biographies retain Arabic names pending approved transliteration.

| Page     | Arabic               | English review  |
| -------- | -------------------- | --------------- |
| Home     | `/`                  | `/en/`          |
| About    | `/about/`            | `/en/about/`    |
| Services | `/services/`         | `/en/services/` |
| Contact  | `/contact/`          | `/en/contact/`  |
| Terms    | `/1الشروط-والأحكام/` | `/en/terms/`    |
| Privacy  | `/1سياسة-الخصوصية/`  | `/en/privacy/`  |

All review pages remain noindex. Sitemap is empty; no premature canonical/hreflang. Actual-production mode refuses all six unapproved English routes with server-rendered Arabic 404 recovery; the final seven-route check records no page errors. URL-derived locale overrides spoofed headers. Future publication requires explicit locale, route, translation and indexing approvals together. The [deployment runbook](DEPLOYMENT_RUNBOOK.md) and [Phase 09A settings](PHASE_09A_HANDOFF.md) remain the owner-operated deployment instructions; review availability never approves legal publication.

Desktop travel uses exact critically damped interpolation with continuous velocity, quintic spatial crossings and approximately 1.45 seconds of settling after the latest input. Native page scrolling remains immediate. Smaller crossings, subdued rotation and studio light/ambient layers preserve one original scene. Mobile fades and shrinks before relocating below 2.5% opacity, then restores at the latest destination; interrupted/reverse scrolling updates the target without restarting an entrance sequence. Text clearance hides unsafe crossings. The layer lives in document space, so native compositor scrolling moves it with the text before the next JavaScript frame; this corrects a transient mobile overlap found in dense video sampling. Reduced-motion/no-JS/no-WebGL retain static reservations and essential HTML. Ambient pause remains available in footer display preferences; deliberate pointer/scroll interaction can still settle, then idle frames stop.

Typography now uses official **IBM Plex Sans Arabic / IBM Plex Sans**, weights 400/500/600, self-hosted unmodified upstream WOFF2, swap, adjusted fallback, no unused-face preload or synthesized weight. Full IBM OFL notices, revision and hashes are in [font records](../licenses/fonts/README.md). The original logo lettering, symbol geometry and official palette are untouched. Recalculated headline/prose scales, explicit English reading flow, inline values, grouped indivisible figures and distinct service/process/contact compositions refine the existing site without rebuilding it.

## Hero image, provenance and rights

Owner explicitly approves the supplied wide library/desk image as a **visual design asset**, not verified authentic office photography. Source SHA-256/dimensions and optimized WebP derivative hashes/crop are in `public/media/provenance.json`. A forest overlay preserves the visible scene behind readable HTML and the champagne sculpture. Desktop receives 1920/1280 variants; mobile receives a 768×512 crop from the source, correcting the visibly blurred first mobile panorama treatment. The original source file was not modified; derivatives were resized, cropped and encoded only. No replacement scene was generated, and no watermark was retouched or erased; responsive crops exclude peripheral portions of the source.

The same visual was observed on the current official WordPress homepage through read-only Chrome inspection. This confirms publication, not ownership, licence, authenticity or rights transfer. Other supplied library imagery appears rendered; a branded-wall photo appears photographed but lacks public-use clearance. Neither is used. No authentic additional photographs could be responsibly cleared for About/Contact in this task. Obtain original authentic photography and public-use rights before making authenticity claims. The original 2048×512 source also limits detail when displayed in a tall crop.

SABIC's real public page and the current Pionexs homepage were visually inspected for hierarchy/photography/navigation quality. Aramco's public text was accessible, but actual browser navigation failed (HTTP/2, then timeout); SDAIA browser attempts timed out/requests were rejected. No claim of complete rendered inspection of those two. No reference branding, code, artwork or captures enters delivery.

## Review and corrections

The first production browser run found a homepage metadata callback signature mismatch despite compilation succeeding; the explicit wrapper was fixed. Strict CSP rejected the image helper's generated inline style, so the decorative responsive hero uses a native picture with explicit dimensions and priority. Initial English inner pages inherited Arabic alignment/punctuation; their reading compositions were corrected. The mobile focal crop was improved after viewing actual captures. A legacy viewport-based gutter squeezed legal prose to 304px at 1920px; capped internal padding restores a proper reading width, now explicitly asserted for both languages. A collapsed short-landscape menu was corrected with a compact in-flow panel; new tests require real panel height and every action substantially inside the viewport. Motion pause tests now wait for intentional cinematic/pointer settling before taking a rest baseline, retaining exact pose and zero-idle assertions.

A raw-HTML release check exposed Next’s page-thrown 404 shell issue, also described in [upstream issue 99287](https://github.com/vercel/next.js/issues/99287). Six explicit English entries and an internal rewrite to genuinely unmatched routing preserve native 404 status and localized recovery HTML without JavaScript; the original Arabic Unicode legal dispatcher remains. No framework upgrade, experimental feature or public route was introduced. Raw server recovery markup is now asserted, rather than relying on hydrated browser text.

Final measurements and delivery evidence follow. Physical Android/iPhone GPU/battery/thermal behavior, VoiceOver/NVDA and post-release field INP/CWV remain unmeasured. Automated checks and agent inspection do not constitute owner approval or complete accessibility conformance.

## Final validation and delivery

Strict TypeScript, ESLint, formatting, asset/font integrity and production build pass under Node **24.24.0 / npm 11.21.3**. The dependency audit reports **zero vulnerabilities**. All 46 baseline commits remain ancestors; the new implementation and delivery documentation are local only. New hosted GitHub Actions have not run because pushing is explicitly withheld; the green 46-commit hosted baseline is historical evidence, not CI for these changes.

| Executed validation                                                                                | Result                                                                             |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Unit/component logic, including spring continuity                                                  | 47 passed in 13 files                                                              |
| Complete production-browser suite, Chromium / Firefox / WebKit                                     | 381 passed                                                                         |
| Development browser suite                                                                          | 6 passed                                                                           |
| Final targeted bilingual, foundation and page regression after decorative accessibility correction | 171 passed                                                                         |
| Isolated actual-production raw HTTP gate                                                           | Arabic home 200; all six English routes 404, real Arabic recovery HTML and noindex |
| Screenshot capture checks                                                                          | 190 captures; zero recorded page errors or horizontal overflow                     |

The final accessibility correction hides the decorative sculpture/SVG fallback from the accessibility tree. The localized header remains the firm’s accessible identity. No Arabic image description is redundantly announced on English pages. This changes accessibility semantics without changing the recorded imagery; the 171 focused checks verify the final source. No meaningful prior assertion was removed: exact paused poses/zero idle frames remain, and raw recovery markup, reading width, actual menu visibility, resource cache policy and native scroll continuity are now explicitly asserted.

The offline gallery contains **12 before captures** from the actual 46-commit Arabic build, **84 after openings** across all twelve pages at 320 / 390 / 430 / 768 / 1024 / 1440 / 1920px, **96 major-section captures**, four menus, six static/fallback states and **eight actual WebM browsing recordings**. English did not exist in the before build. Agent inspection used 26 contact sheets, original-resolution spot checks and Video Understanding sampling across all eight clips, with denser 4fps transition/reversal windows. The local decoding of an apparent remote-frame text artifact at English-mobile 24s was intact. The recordings are unedited browser captures, 25fps encoding without audio; that is not a claim of sustained rendering FPS. Mobile is emulated viewport/touch capability with native wheel input.

## Actual performance and resource cost

**28 complete final Lighthouse audits:** one cold default simulated mobile and desktop profile for each of twelve routes, with a second home run in both languages/profiles. Lighthouse **13.8.0**, native Chrome **159.0.8154.58**, sequential loopback production-build measurements after browser/capture jobs. The raw reports preserve profile settings, warnings and failures. A preliminary run contains 33 complete samples; two trace attempts across the two passes returned `NO_NAVSTART`. Those recording failures and the preliminary summary are retained, and affected URLs were rerun. No complete score was discarded. The final table uses only the final build.

| Localized page | Mobile performance (each final run) | Desktop performance (each final run) |
| -------------- | ----------------------------------- | ------------------------------------ |
| AR home        | 92 / 92                             | 100 / 100                            |
| AR about       | 98                                  | 100                                  |
| AR services    | 98                                  | 100                                  |
| AR contact     | 98                                  | 100                                  |
| AR terms       | 98                                  | 100                                  |
| AR privacy     | 98                                  | 100                                  |
| EN home        | 95 / 94                             | 100 / 100                            |
| EN about       | 98                                  | 100                                  |
| EN services    | 97                                  | 100                                  |
| EN contact     | 98                                  | 100                                  |
| EN terms       | 98                                  | 100                                  |
| EN privacy     | 98                                  | 100                                  |

All final samples score **100 accessibility / 100 best practices**. SEO is **63**; its sole failing audit is `is-crawlable`, because staging indexing is deliberately blocked. No publication safeguard was disabled for scoring. Mobile performance spans **92–98**, desktop **100**. Across the final set, lab LCP spans **0.246–3.122s**, maximum TBT is **185.5ms**, and maximum CLS is **0.0237**. The 2.5s LCP target is not met on every simulated mobile homepage run. These are lab observations; no field INP/p75 CWV or hosted Vercel result is claimed.

Historical Phase 08 Arabic home performance was 96 / 96 / 97 mobile and 100 desktop. This is an earlier measurement session, not a fresh controlled A/B of the 46-commit build. The new typography and hero carry a real resource cost. Historical home initial JS was 146,481 gzip-equivalent bytes; it is now **151,930** (+5,449). Deferred graphics are **209,463** (+57); home CSS is **20,391** (+2,533). Requested Arabic-home fonts increase from **95,544 to 267,852 bytes** (+172,308), exceeding the former font budget under the explicitly selected official Plex system. Installed source fonts total 290,588 bytes; actual per-route requests differ.

The hero adds **75,964 bytes on mobile**, **59,198 at the intermediate desktop breakpoint**, or **118,120 on wide desktop**. Home images total 158,392 mobile / 200,548 wide desktop including the unchanged brand derivatives. Other pages retain 82,428 image bytes; no repetitive or unverified additional photography was added. Media use the same public one-hour/stale revalidation policy as brand assets, while HTML stays private/no-store.

Cold 390px context observations for every route follow. JS/CSS values are sums of Node gzip over decoded response bodies, not claimed deployment transfer encoding; font/image values are actual requested file bytes. All routes request the same **209,463-byte gzip-equivalent deferred graphics** when eligible. Full 24-context resource/waterfall data are included in the archive.

| Page        | Initial JS gzip-equivalent B | CSS gzip-equivalent B | Font B  | Image B |
| ----------- | ---------------------------- | --------------------- | ------- | ------- |
| ar-home     | 151,930                      | 20,391                | 267,852 | 158,392 |
| ar-about    | 150,270                      | 17,881                | 245,548 | 82,428  |
| ar-services | 150,270                      | 17,881                | 245,548 | 82,428  |
| ar-contact  | 150,270                      | 17,881                | 245,548 | 82,428  |
| ar-terms    | 150,270                      | 17,881                | 268,284 | 82,428  |
| ar-privacy  | 150,270                      | 17,881                | 268,284 | 82,428  |
| en-home     | 151,930                      | 20,391                | 138,244 | 158,392 |
| en-about    | 151,930                      | 20,391                | 142,276 | 82,428  |
| en-services | 151,930                      | 20,391                | 66,340  | 82,428  |
| en-contact  | 151,930                      | 20,391                | 66,340  | 82,428  |
| en-terms    | 151,930                      | 20,391                | 66,340  | 82,428  |
| en-privacy  | 151,930                      | 20,391                | 66,340  | 82,428  |

Four AR/EN × 390/1440 motion profiles on this host’s **Apple M1 / ANGLE Metal** each retain one canvas, zero paused frames in the sampled one-second windows, and zero frames after intentional interaction settles. Ambient samples produce 27 frames on mobile and 35–36 on desktop over 1.5 seconds. World-position/opacity/target traces are included. This is a host/emulation observation, not physical Android/iPhone, battery, thermal or sustained-FPS certification.

## Owner-operated deployment and remaining gates

Repository: <https://github.com/OmarAlshehri1/pionexs-website>. Keep the new work local until final visual approval. Current deployment/DNS/WordPress/Search Console are unchanged; automatic Git deployment remains disabled. Exact manual instructions are in [Phase 09A handoff](PHASE_09A_HANDOFF.md) and [deployment runbook](DEPLOYMENT_RUNBOOK.md). For an owner-managed protected Preview: Next.js preset, repository root `.`, **Node 24.x satisfying >=24.24.0 <25**, install `npm exec --yes --package=npm@11.21.3 -- npm ci`, build `npm exec --yes --package=npm@11.21.3 -- npm run build`, and framework-default output. Set `SITE_ENV=preview`; omit `APP_ORIGIN` on Vercel to use the validated generated HTTPS origin, or supply the exact allocated HTTPS preview origin. `NEXT_TELEMETRY_DISABLED=1` is optional. **No application secret is required.** Verify the actual supplied runtime patch; do not bypass the pinned engine checks.

Keep hosting access protection enabled for unapproved English/legal review. Before production indexing obtain visual, business/legal/translation, image public-use and migration/backup approvals. Review locale content approval, each route’s content/publication/indexability and English translation approval, and the global indexing authorization together. Build with actual production stage and exact canonical origin only for an authorized release; verify HTTP/meta index directives, self canonicals, reciprocal approved hreflang, Arabic x-default, robots and sitemap on the real target. Keep previews noindex. Environment variables alone cannot authorize indexing, and implementation does not approve legal translations.

Outstanding: registered form and terminology, partner transliterations/credentials, published claims, mailbox/telephone/map consistency, policy reconciliation with actual processing, authentic additional photography/public-use rights, complete legacy-media disposition/backups, owner visual acceptance, physical devices/assistive technology, and hosted/field performance including mobile LCP acceptance. The current archive does not approve production migration or replace owner-operated backup/rollback checks.

Review archive: `artifacts/final-bilingual/pionexs-final-bilingual-visual-review.zip`; offline gallery: `artifacts/final-bilingual/review/index.html`. It includes actual comparisons, all final captures/recordings, the 206-pair offline draft register, final Lighthouse reports, preliminary/baseline summaries, measured resources/motion, test logs and font/image provenance. Diagnostic home/project paths are redacted in exported text; measurements and audit outcomes are unchanged. Original images/identity books/restricted fonts/private reference captures are excluded. Archive CRC, SHA-256 manifest and offline gallery links/media are verified separately in the delivery summary.

Local implementation commit: `c49037b` (`feat: refine corporate bilingual review and sculpture choreography`). The separate evidence/tooling/documentation increment brings the preserved history from 46 to **48 commits**; exact final hashes and remote comparison are recorded in the ignored delivery summary. No push occurs. Offline gallery validation loaded all **206 image elements**, played metadata/video frames for all **eight recordings**, verified the six English 390px opening-filter results, and reported zero page errors. Exported local links and private-path scan pass. Upstream OFL notices retain their exact supplied text, including two source trailing spaces; authored diffs pass whitespace review.
