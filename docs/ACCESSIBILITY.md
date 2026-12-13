# Responsive design and accessibility strategy

Target: applicable WCAG 2.2 AA, with intentional Arabic-first art direction. This is a plan, not a conformance claim. Source standard: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). No formal accessibility audit was executed in discovery.

## Responsive acceptance matrix

| Width    | Proposed art direction and key validation                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 320      | Single column; complete title/CTA visible without horizontal scroll; static/small symbol; global menu and separate section disclosure |
| 375, 390 | Mobile primary composition, readable Arabic measures, thumb-friendly controls; validate wrapping and keyboard-open form               |
| 430      | Mobile layout with more breathing room, not stretched desktop hero                                                                    |
| 768      | Tablet editorial layout, optional adjacent smaller symbol where text remains readable; test both orientations                         |
| 1024     | Decide rail visibility based on actual content fit/height, not desktop label; collapsed navigation if cramped                         |
| 1280     | Full header, physical left section rail and right sculpture with protected copy area                                                  |
| 1440     | Primary desktop art-direction reference, precise typography/negative space                                                            |
| 1920     | Maximum content widths and controlled sculpture scaling; no excessively long prose lines                                              |

Test portrait and short landscape (including 844 × 390 and 1024 × 768). Use content-driven breakpoints, clamp-based fluid type, safe-area insets and `min-width:0` grid children. Avoid body-wide overflow hiding as a repair for broken content; clip only decorative canvas layers. Arabic/English routes need independent line-wrap review. Test 200% text zoom and reflow at 400%/320 CSS px equivalent. Menus must scroll internally in short viewports without trapping page access.

## Semantics and keyboard

Use header/nav/main/footer landmarks, skip-to-content link, one meaningful page H1, properly nested section headings and real anchor links. Global navigation and page-section navigation need distinct Arabic/English accessible labels. Active section uses `aria-current="location"` and shape/text emphasis, not color alone. Anchor offsets prevent the fixed header hiding targets; deep-link focus should be intentional and not forcibly moved on passive scroll.

Mobile global menu trigger is a named button with expanded/controls state. If implemented as modal, trap focus within it, make background inert, close on Escape, restore trigger focus and preserve scroll position. Avoid trapping focus for a simple nonmodal disclosure. Closing or navigation must not leave focus in removed DOM. Section disclosure is separately named and must not duplicate/confuse the global page list. All controls work without pointer hover or drag.

Provide obvious focus indicators with adequate contrast and offset; ensure focus is not hidden by sticky elements (WCAG 2.2). Prefer ≥44 × 44 CSS px targets; AA target-size minimum is 24 × 24 subject to spacing/exceptions, not a blanket 44px requirement. Contact links need meaningful names; no punctuation-only links. Touch movement is optional decoration, never a required interaction.

## Color, typography and RTL

Calculated sRGB contrast from the verified HEX values: green/warm white **9.17:1**, green/sand **5.91:1**, sand/warm white **1.55:1** (rounded; recompute against actual rendered states). Sand on warm white fails even the 3:1 large-text threshold.

Text contrast ≥4.5:1 normal and ≥3:1 large; UI boundaries/focus/icons ≥3:1 where required. Check actual combinations and hover/disabled/error states with tooling. Sand on warm white is unsuitable for essential small text unless independently meeting the required ratio; do not let an identity mockup dictate inaccessible body text. Logos have different contrast treatment, but surrounding navigation does not inherit a logo exception.

Set `lang="ar" dir="rtl"` for Arabic and `lang="en" dir="ltr"` for approved English. Isolate email/telephone/numbers with bdi or appropriate directional spans. Preserve Arabic joining, avoid arbitrary letter spacing and verify glyph/diacritic coverage. Physical left rail/right sculpture are intentional artistic grid areas; internal reading flow and keyboard order must follow meaningful DOM order, never visual CSS reordering that confuses reading.

## Motion, canvas and fallback

Honor reduced motion before animation begins, with static poses, no smooth-scroll travel or parallax. Nonessential prolonged moving content needs a pause/static option where applicable; avoid flashing and continuous motion by default. Essential text is visible without animations/JS. Decorative canvas is `aria-hidden`, not keyboard-focusable, and pointer events cannot block links. The accessible logo/firm name lives in HTML/image text alternatives outside canvas. A static symbol fallback occupies identical reserved space for unsupported WebGL, failures and reduced-motion users. No visual-only facts may disappear with canvas.

## Forms and assistive technology

Use persistent visible labels, correct autocomplete/inputmode, clear required/optional state, server validation and explicit Arabic errors linked with `aria-describedby`/invalid. Focus an error summary on submit when helpful and announce delivery status through a polite live region. Do not announce decorative animation/progress frame by frame. Optional email must remain optional in schema and messages. Avoid CAPTCHA unless justified and accessible. No drag-only controls.

Manual checks: keyboard-only through all menus/anchors/form, VoiceOver with Safari, NVDA with Firefox/Chrome when available, zoom/reflow, forced-colors, reduced motion and touch. Automated axe scans complement these checks and cannot establish conformance. Verify photographs/person names before meaningful portrait alt, and empty alt for decorative duplicates.

## Phase 02 verification

Implemented Arabic document language/direction, correctly marked LTR specimen regions, semantic main/footer/heading structure, visible keyboard skip link/focus, semantic color roles, target-height conventions, mobile-first containers/fluid typography, small viewport sizing, emergency heading wrapping and reduced-motion tokens. No global menu, section rail, canvas or enquiry interaction exists yet, so their acceptance tests remain later phase work.

Production Playwright passed all nine target widths in Chromium/Firefox/WebKit, plus short landscape and 200% root text resizing with 320px reflow. A long Latin brand word initially overflowed at enlarged text and was fixed with emergency heading wrapping, not body-wide overflow hiding. Skip-link traversal/activation passes; macOS WebKit's Option+Tab link traversal convention is explicitly exercised. Standard Tab passes Chromium/Firefox. No JavaScript is required for essential preview identity/content.

Axe scans with WCAG 2/2.1/2.2 A/AA tags reported **zero violations** at 390 and 1440px in all three production engines; the local mobile specimen also passes axe across all three. These automated results do not establish full WCAG conformance. VoiceOver/NVDA, physical devices, OS forced-colors and real-browser 400% zoom were not manually audited; 320px reflow is covered, not claimed as equivalent to a completed assistive-technology audit. Native-reader approval of final Arabic typography remains an owner review step.

## Phase 03 actual verification

Native details/summary global disclosure works without JavaScript. Escape restores summary focus; outside pointer, link activation and focus departure close it. Desktop resize restores focus to the visible logo even if CSS hides the summary before the media callback; a unit regression and nine repeated browser cases cover that race. Native disclosure accessibility-tree inspection confirms name/focusability/expanded state; no redundant button role is added. Desktop/global/mobile section navigation have distinct labels, real anchors, aria-current and visible focus. No modal/focus trap/body lock or scroll hijack.

Production suite: 78 passed across Chromium/Firefox/WebKit; development: 6 passed. Axe reports zero violations in tested normal desktop/mobile, open-menu and scrolled-contact states. All nine approved widths pass normal and 200% root-text reflow, plus short laptop 1280×600, mobile landscape 844×390 and tablet 1024×768 coverage. Full-opacity sand index numerals retain 5.91:1; a continuous desktop forest lane preserves rail legibility over the contact boundary. Reduced-motion entrance/anchor behavior and essential no-JS content pass. Automated coverage does not establish full WCAG conformance; manual screen readers, physical devices, forced-colors and native-reader typography approval remain outstanding.

## Phase 04 graphics enhancement

Immediate server SVG retains the official Arabic alternative; canvas is aria-hidden, unfocusable and pointer-events none. Essential company information/navigation remains HTML. Reduced-motion/data-saving/reported low-memory users retain SVG without graphics imports; runtime preference changes dispose and replace canvas cleanly. No touch tilt, sensor permission, focus capture, scroll interception or prolonged idle animation. Failure never removes the accessible logo/content.

Final 108 production tests cover all nine widths both before and after scene initialization, 200% root text, short landscape, no-JS/native-menu/keyboard, open-menu/scrolled-contact axe and security/SEO regressions. Zero axe violations in tested states. Header/rail labels increased without sacrificing reflow; phone/legal links have internal spacing beyond the desktop lane. Graphics interaction, unsupported/lost context, idle/offscreen and simulated visibility/preference behavior pass all three engines. Automated results and software-rendered captures do not establish full WCAG conformance, manual screen-reader/forced-colors coverage or physical touch-device acceptance.

## Phase 05 implemented evidence — 11 December 2026

Final production tests cover all nine approved widths, 200% text, short viewports, keyboard/native mobile menu operation, six real anchors/history/current section, stable six-row hover geometry, no-JS complete content and existing reduced-motion/WebGL fallback lifecycle. Intrinsic grids/wrapping fix observed about-value/stat/footer overflow without body clipping. Explicit section selection focuses the target; passive scroll does not. Desktop/mobile/open-section-menu/footer axe states report zero violations. All 129 production browser checks pass across Chromium/Firefox/WebKit. This is tested evidence, not full WCAG conformance; manual screen-reader/forced-colors/native-reader/physical-device review remains outstanding.

## Phase 06 implemented evidence — 11 December 2026

Whole phrases/rows animate without breaking Arabic shaping. One-shot starting states remain readable (opacity at least 0.78); failed/unsupported effects leave server content intact. Explicit focus cancels ancestor entrance movement. Live reduced-motion changes cancel effects and release GPU enhancement; sampled profiles report zero running effects/static scene. No-JS content, reduced motion, direct anchors/history, keyboard/mobile index/focus, 200% text/nine widths and context-loss/static alternatives pass. Service descriptions remain open, with stable hover/focus/pressed geometry and equivalent keyboard feedback. Native mobile disclosure and normal scrolling remain. The 390/430px footer uses two link columns; narrower/enlarged text stacks naturally. Tested axe states report zero violations. Manual AT/forced colors/native Arabic/physical-device review and full conformance remain unmeasured.

## Phase 07 executed coverage and manual limits

All six pages pass nine normal/enlarged-text widths plus short laptop/mobile landscape/both tablet orientation checks in three engines. Actual touch contexts, keyboard menus/indices, route focus, anchors/history, semantic names/headings, no-JS content and reduced motion are exercised; secondary desktop/mobile axe states have zero reported violations. Latin text uses directional isolation; bilingual review cells explicitly set lang/dir. Zoom-equivalent 640 CSS px/DPR2 reflow is tested, not native browser-UI zoom. VoiceOver is installed but was inactive; speech/announcements were not manually tested and no global settings changed. NVDA, physical devices/browser chrome/safe areas, forced colors and native-Arabic specialist review remain outstanding. No complete WCAG conformance claim. Detailed findings/evidence: [Phase 07 report](PHASE_07_REVIEW.md).

## Phase 07C persistent-motion controls and proportions

The single decorative scene now has a named keyboard/touch pause toggle in the shared header. It pauses autonomous float and lighting together, holds phase, persists for the session, and leaves deliberate scroll/pointer input available. The inactive no-JavaScript control is hidden; reduced motion disables it and keeps the server SVG/no-import path. A 44px minimum target has dedicated clearance from the native menu close button. Enlarged-text header shrink, positive flex basis for native no-JS panel flow, and header-resize scene remeasurement address actual browser findings. No text/links belong to the canvas; it remains aria-hidden/pointer-transparent.

The four-stage process now forms a complete readable desktop overview and a sequential mobile list, with restrained numbers and all descriptions present. Statistics use intrinsic columns; browser checks verify unbroken figures at all nine widths and both normal/200% root text. Axe, keyboard/touch, no-JS, reduced/paused/hidden/offscreen, fragment/history and full six-route regressions remain mandatory. Finite automated results and root-font reflow do not establish native zoom, manual screen-reader speech, physical-device behavior or full WCAG conformance. Exact executed results and visual evidence: [Phase 07C review](PHASE_07C_REVIEW.md).

## Phase 08 scoped accessibility review

Preserved Arabic/RTL reading, one H1 per page, semantic landmarks, native disclosure/radio/navigation, visible skip/focus indicators, 44px floating return, motion session preference and reduced-motion fallback. Source services and legal/biography text remain server-rendered; no artificial shortening or hidden score-only content. Existing three-engine checks cover keyboard/history/route focus, service selection, menus, touch-sized controls, text enlargement/reflow, no-JS and graphics failures. New checks cover font delivery failure and generic Arabic error recovery without exception disclosure.

Actual Chromium forced-colors inspection exposed invisible header identity/menu graphics: the CSS mask and line backgrounds became Canvas, matching the header. Fixed only those graphics to use system CanvasText with narrowly scoped forced-color-adjust none. Normal palette/layout and original assets are unchanged. Added a three-route native menu/keyboard regression in each engine; final capture is inspected separately. Forced-colors emulation is not a physical Windows high-contrast-device test.

Normal viewport inspection covers all six pages at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; extra evidence covers short/intermediate viewports, native 200%/400% browser zoom, menu/selection states, footer/return/focus and static fallbacks. No numeric suffix separation or reading obstruction should be accepted merely because an automated sweep passed. Final findings and exact test results: [Phase 08 review](PHASE_08_REVIEW.md).

Automated axe/Lighthouse and browser input checks do not establish full WCAG 2.2 AA compliance. Manual VoiceOver/NVDA speech/order, native-Arabic legal/editorial review and representative physical phones remain unavailable/unperformed. Do not call emulated 390px layout a physical-phone benchmark or programmatic keyboard checks a manual screen-reader audit. No accessibility certification is claimed.

The final Lighthouse pass also exposed a Services selector heading-order issue (H1 directly to H3) that the WCAG-tag-only axe configuration did not flag. The shared index now renders H2 on Services and H3 under Home's existing H2, with class-based styling preserving its appearance. Added visible heading-sequence assertions across all six routes. Before/after reports remain distinguishable; this demonstrates why automated tools with different rule sets complement each other.

## Final bilingual refinement

Arabic and English review routes have correct root language/direction, equivalent-page native language links in desktop/mobile navigation, localized skip/navigation/motion/recovery labels and mixed-script name isolation. Reduced motion, no JavaScript and unavailable WebGL retain essential content and reserved static identity. Short-landscape menu visibility is tested by actual panel height and every action's viewport intersection. Corporate Plex text, nonwrapping statistics and legal paragraphs are reviewed at seven widths. Automated axe/browser checks supplement visual inspection; physical-device behavior and VoiceOver/NVDA execution remain unverified and are not claimed as conformance.

The visual sculpture and its SVG fallback are decorative and hidden from the accessibility tree, including when WebGL is unavailable. The firm identity remains available through the localized header link. This prevents duplicate Arabic symbol descriptions on English review pages without hiding meaningful text, navigation or motion preferences. Focused bilingual/accessibility checks assert the accessible header name and absence of the redundant image role.
