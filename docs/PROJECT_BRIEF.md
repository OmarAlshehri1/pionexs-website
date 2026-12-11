# Project brief and environment audit

Evidence date: 11 December 2026 (Asia/Riyadh). Status: discovery recorded; owner decisions outstanding.

## Outcome and scope

Rebuild the existing Saudi legal practice's WordPress site into an original premium experience grounded in its identity. The first implementation milestone is the homepage. Deliver outstanding Arabic typography, immersive logo sculpture, restrained cinematic motion, strong security/SEO, responsive behavior, performance, WCAG 2.2 AA and maintainable tested code.

Phase 01 authorizes read-only public and original-asset inspection, planning, documentation and genuine local commits. It excludes framework initialization, dependency installation, components, placeholder pages, scenes, deployments, production/DNS changes, pushing and Phase 02 work. Quality takes precedence over speed.

## Environment: observed

| Item | Finding |
| --- | --- |
| Workspace | Expected newly cloned project directory; initially contained `.git` only |
| Git | Unborn `main`; no initial commits or changes; upstream `origin/main` reported gone because remote branch has no known commit |
| Remote | Fetch/push `https://github.com/OmarAlshehri1/pionexs-website.git`; no remote writes performed |
| Identity | Existing user name/email configured and usable; personal values intentionally omitted; global settings unchanged |
| Runtime | Node 25.2.1; npm 11.6.2. Node meets Next's numerical minimum but is not the proposed production runtime; use a supported LTS in Phase 02 |
| Browser | Installed Google Chrome driven headlessly by an existing Playwright installation, read-only, from another local project; no package copied or installed |
| Browser alternatives | Firefox and Safari installed; cached Playwright WebKit present. Their automation compatibility was not executed; no claim of cross-browser coverage |
| Inspection | Python 3 standard library, `file`, `sips`, Quick Look, Poppler `pdfinfo`, `pdftotext`, `pdffonts`, `pdftoppm`, `pdftocairo`, `pdfimages` available |
| Vector/PDF | Primary AI is an unencrypted PDF-compatible Illustrator document; all 13 pages rendered, text/font metadata inspected, page 2 converted to SVG outside repository |
| Missing/unneeded | No dedicated browser connector; no Illustrator application found in Applications listing. Python Playwright/Pillow/PyMuPDF not available; working alternatives used without installation |
| Testing | No project toolchain/manifest exists. No application tests, build, lint, Lighthouse or field CWV measurement performed |

## Evidence discipline

The [production website](https://pionexs.com/) and authorized local assets are factual sources. The [reference](https://grlicalaw.com/) informs visual principles only. Metadata and DOM extraction supplement actual desktop/mobile screenshots, scrolling, pointer movement and menu interaction. Public reads only; no form submission, intrusive testing, authentication bypass or access-challenge circumvention.

Temporary screenshots, extracted SVG, JSON evidence and rendered identity pages live in an OS temporary discovery directory outside the repository; they are not permanent deliverables and may expire. No downloaded reference source code or artwork is committed. Owner documents are classified without extracting private client contents. Source filenames are used only where appropriate, with no sensitive absolute paths.

## Known limitations

Some direct HTTP reads returned 403 while ordinary Chrome navigation succeeded; do not infer missing pages from extraction failures. Animation-hidden text differs from `innerText`; inspect original DOM text as well. Reference first view stayed on its loader for more than seven seconds; later loaded captures were inspected. Exact animation curves, source camera/light parameters, field performance and business registration are not established by public inspection.

The owner approved PIONEERS law & healthcare as English display name. Registered entity naming, licensed webfonts, approved English copy, historical brand contact conflicts and current substantiation of published statistics remain review items. Phase 01 must not be labelled complete while essential identity/content questions remain unverified.
