# Instructions for all project agents

## Phase and authorization

Current status: **Owner visually approves Phase 07D and accepts Phase 08 as the local baseline for hosted staging. Phase 09A GitHub push, actual CI and deployment preparation are authorized. The owner now handles Vercel, domain configuration and Search Console manually; do not attempt Vercel authentication or deployment. Stop before Phase 09B.** Preserve all 44 baseline commits and subsequent genuine history. Read relevant project documents before changes; future phases remain gated.

- Never advance to an unapproved phase. Obtain explicit owner approval for each gate in `docs/ROADMAP.md`.
- Implement expanded Phase 07: all six verified Arabic pages, page-specific navigation, protected bilingual drafts, responsive/accessibility/SEO refinement. Replace the superseded hero-only threshold with the authorized continuous homepage sculpture journey; preserve source wording. Do not publish English, enable indexing or proceed to Phase 08 without explicit approval.
- Phase 09A authorizes verified non-force pushes only to `https://github.com/OmarAlshehri1/pionexs-website`, actual GitHub CI and deployment preparation. The owner supersedes Vercel execution authorization: do not authenticate, create/change a Vercel project, deploy, configure domains or access Search Console. Supply exact manual settings and release instructions. Do not change repository visibility, connect the production domain, change DNS, modify/delete WordPress, enable indexing/English/tracking, purchase services or begin Phase 09B without separate explicit approval.
- Never modify original brand assets or unrelated repositories. Read-only use of an existing inspection tool is permitted; no changes to its installation.
- Do not spawn agents unless explicitly authorized by the user or applicable instructions.

## Content and brand

- Preserve verified Arabic meaning, factual claims, practice areas, names, contact details and URLs. Read `docs/CONTENT_INVENTORY.md` and `docs/URL_MIGRATION.md` before changing content or routing.
- Record source URL and evidence status. Separate observed publication from independent substantiation. Never invent statistics, qualifications, awards, testimonials, people, locations or opening hours. Accurate English translations may be prepared as explicitly unapproved drafts; never publish/index them.
- Resolve conflicting identity with the owner. Do not silently substitute Pionexs for PIONEERS, or infer a registered English company name.
- Respect official geometry, colors and typography in `docs/BRAND_GUIDELINES.md`. Do not extract embedded font programs or assume web licensing. The owner authorizes a properly licensed close substitute for Shamel while its web rights are pending.
- Keep originals, Illustrator/PDF identity books, client documents, restricted fonts, private paths and copyrighted reference captures outside Git.

## Creative standards

Follow the owner-approved direction in `docs/DESIGN_REFERENCE.md`. Remove the persistent desktop rail and mobile section index everywhere, reclaim their layout reservation, and retain the right hero sculpture; RTL applies to reading flow, not automatic mirroring of the composition.

Prohibit generic AI layouts, repetitive rounded card grids, excessive glass, random gradients, neon glow, decorative badges, icon clutter, generic SaaS layouts, unlicensed stock, invented marketing copy, excessive animation and purposeless ornament. Use original brand geometry, editorial Arabic type, negative space, deliberate section variation and restrained motion. Never copy reference code, branding or artwork.

## Engineering and delivery

- Follow the approved `docs/ARCHITECTURE.md`; use strict types, server-first content, isolated client animation/WebGL, central tokens/routes/content/SEO, and reusable page-specific section definitions.
- Treat security, SEO, accessibility, responsive design and performance as requirements in every phase. Consult their documents before relevant edits. Essential content must work without WebGL and without animation.
- Test actual changes with relevant checks in `docs/TESTING_STRATEGY.md`; report what ran and what did not. Never claim passing tests, performance, security or accessibility without evidence.
- Work in coherent increments. Review diffs and staged paths; exclude unrelated and restricted files. Use accurate Conventional Commits after relevant validation. No empty commits, fabricated timestamps or artificial history. Never change global Git settings.
- Update `docs/PROGRESS.md` and significant decisions in `docs/DECISIONS.md`. Keep observed facts, proposals, accepted decisions and unresolved questions distinct.
- Outstanding Shamel rights, translation approval, photography and contact inconsistencies do not block local foundation development; retain them as production gates. Stop at blockers affecting truth, actual asset licensing, phase permission or production safety. Continue independent authorized work where possible and report limitations precisely.

## Implemented foundation conventions

- Use the pinned Node 24.24.0/npm 11.21.3 environment; the ignored project-local runtime is selected by `scripts/npm.sh` when available. Never replace the system runtime or alter other projects. Use `npm ci` and preserve exact lockfile integrity.
- Read installed Next documentation for changed APIs. Keep automatic framework agent-file generation/upgrades disabled so project instructions and dependency decisions remain controlled. Generated next-env.d.ts is ignored.
- Keep the root opening preview noindex and the developer specimen unavailable in production builds. Never publish English draft imports, unimplemented sitemap URLs or invented company schema. Production readiness requires all legacy routes/media, not merely this preview.
- Keep all authored components server-first. Do not install GSAP/Three/Fiber/Drei until the approved phase requires them. Phase 07C authorizes subtle autonomous motion and dynamic studio lighting within the single scene, with a user pause control, reduced-motion/hidden/offscreen suspension and measured adaptive frame scheduling. Preserve current CSP, fallback, responsive and accessibility guarantees.
- Use centralized tokens and explicitly licensed Tajawal/Manrope derivatives. Only the three named OFL font exceptions are allowed; original Shamel/source identity files and unconfirmed photos remain excluded. Brand/font changes require provenance/hash and visual review.
- Validate actual changes with `check`, production build and relevant Playwright mode. Production browser tests use port 3100; development mode uses 3000. Mac WebKit link traversal tests use Option+Tab. Never confuse browser automation evaluation with a parser-injection security test.
