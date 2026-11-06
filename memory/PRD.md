# PRD — Vestala Oceanus Corporate Website (vestalaoceanus.com)

## Original problem statement
"https://flowforge-precision-group.lovable.app — create a website for vestalaoceanus.com which can be hosted in cpanel"

Recreate the structure/content of the reference site with a premium ocean-inspired presentation (deep navy, warm ivory, restrained gold) and deliver the simplest cPanel-compatible output: a static build.

## Product requirements (static)
- Present company services: custody transfer, LACT systems, flow metering, meter proving, automatic sampling, industrial automation, maintenance/AMC.
- Interactive LACT measurement & VCF (volume correction factor) simulator.
- Project gallery with category filters.
- WhatsApp contact integration + enquiry form (mailto) + consultation booking modal.
- Fully static output uploadable to cPanel `public_html`.

## User personas
- Energy-sector operations/engineering leads evaluating custody transfer vendors.
- Procurement teams checking standards compliance (API MPMS, ISO 9001).
- Prospects who want fast contact via WhatsApp/phone/email.

## Architecture
- Frontend-only static React app (react-scripts via craco). No backend, no database — deliberate, to match the cPanel shared-hosting requirement.
- Key files:
  - `/app/frontend/src/App.js` — entire single-page site (hero, about, services, LACT simulator, automation tabs, capability, projects, standards, testimonials, contact, footer, consultation modal).
  - `/app/frontend/src/App.css` — full custom theme (navy/gold, Manrope + DM Mono, Georgia serif display).
  - `/app/frontend/public/images/*.jpg` — locally bundled imagery (self-contained, no external CDN dependency).
  - `/app/frontend/public/fonts/` — locally bundled DM Mono + Manrope woff2 + fonts.css.
  - `/app/frontend/public/index.html` — branded title/meta.
  - `/app/frontend/build/` — production static output for cPanel upload (generated via `yarn build`).
- Backend (`/app/backend`) is unused. Do NOT wire it up unless the user explicitly asks for server-side features.

## Implemented (with dates)
- 2026-07: Full single-page site built from design guidelines (deep navy #06131f, gold #d8af5a, ivory #f2efe8).
- 2026-07: Interactive LACT net-volume simulator with VCF correction (flow, temperature, pressure, BS&W sliders).
- 2026-07: Automation module tabs (PLC / Flow computer / SCADA / HMI), project gallery with 6 filters, standards strip, testimonials.
- 2026-07: Contact form + consultation modal via mailto:info@vestalaoceanus.com; WhatsApp links (wa.me/917994090018) incl. floating button.
- 2026-07: E2E test agent validation — 100% pass (/app/test_reports/iteration_1.json).
- 2026-07: Made build fully self-contained for cPanel — bundled all 6 images locally in /public/images, bundled fonts locally in /public/fonts, removed Google Fonts/Unsplash runtime CDN dependencies, branded page title/meta.
- 2026-07: Award-layer motion redesign — lenis momentum scrolling (delegated anchor handling), kinetic hero with masked line-by-line reveal, scroll parallax + fade on hero image, 3D mouse-tilt telemetry card, slow editorial marquee strip, numbered manifesto chapters section (01/02/03 ghost numerals), clipped-frame + spotlight photography treatment (about/capability), framer-motion scroll-reveals and staggered micro-interactions across all sections.

## Pending user input
- RESOLVED 2026-07: User supplied official white logo (logo white.webp). Now used in header + footer (/images/logo-white.webp), replacing text brand lockup. Also fixed a duplicated HTML fragment at the end of public/index.html.
- Remaining placeholder content: project titles/descriptions, testimonials, phone/email/address still sample data. Gallery photos for "PLC Control Cabinet" (automation) and "Downstream Petrochemical Complex" remain stock — send real ones to replace.
- 2026-07: Swapped in 5 real project photos supplied by user — gallery cards 1-4 (skid-outdoor, metering-tubes, skid-instrumentation, shop-pumps) + capability section (fabrication-hall). All bundled locally and in the cPanel build.
- 2026-07: Added "How a LACT system works" section (#how-lact-works, between Solutions and Technology) built from the user's company PDF — 8-step operating sequence (Inlet → Strainer → Air eliminator → BS&W analyzer → Flow meter → Prover → Auto sampler → Control system) rendered as an animated pipe with travelling gold pulse, auto-cycling stations (2.8s loop), clickable steps, and a synced detail card.
- 2026-07: Embedded the user's LACT process-flow diagram (lact-diagram.webp) in the same section as a full-width "FIG. 01" banner plate; a gold pulse rides along the actual diagram, position-synced to the active step (stops at 5/13.5/26/37.5/48.5/63/77/92%).
- 2026-07: Hero backdrop swapped to the user's real blue-sky skid photo (skid-outdoor.jpg). Note: same photo also appears in gallery card 1.
- 2026-07: Favicon set from the user's square logo mark — recolored to gold-on-navy for legibility (source was navy-on-transparent); generated favicon.ico (16/32/48), favicon-32.png, apple-touch-icon.png, logo-192/512.png in /public and linked in index.html.
- 2026-07: Heading font changed from Georgia serif to Plus Jakarta Sans (user request) — bundled locally (weights 400-800 in /public/fonts), all 17 heading refs switched, serif-origin weights bumped 400→600 for presence, letter-spacing tightened. Body stays Manrope, mono stays DM Mono.
- 2026-07: Footer redesigned into a clean 4-column grid — brand + tagline + WhatsApp button, Explore nav, Solutions list, Contact details with "Start your project" CTA; slim bottom bar retained.
- 2026-09: Contact addresses updated per user — added Corporate Office (4502 Falls Street, Houston, Texas, Ph: +1 346-479-1702) and changed the Coimbatore entry to "Facility in Asia" (No-65, Sabool Business Solutions, 6th Street, Tatabad, Coimbatore, Tamil Nadu, India - 641012, Ph: +91 79940 90018) in contact section + footer; header/footer primary phone = +1 346 479 1702; WhatsApp stays +91 79940 90018.
- 2026-11: Solutions Portfolio restructured into two divisions (user request) — Division A "Custody transfer & automation" (LACT systems, flow metering Coriolis/turbine/ultrasonic/PD, meter proving & sampling, PLC/SCADA/flow computer/HMI, maintenance & AMC) and Division B "Lift irrigation & dam pipelines" (longitudinal piping profiles, hydraulic design & pump head, valves/thrust/anchor blocks, AutoCAD profile drawings, MS/DI/HDPE/RCC pipelines). Section headline now "Two divisions. One engineering standard." Card testids changed to service-card-a-N / service-card-b-N.
- 2026-11: Division detail pages added (user request) — HashRouter routes #/division-a and #/division-b (hash-based so cPanel needs no .htaccess). Solutions section now shows two large clickable division cards. Division A page: hero + the 5 floating service cards + CTA. Division B page: full content from user's pipeline construction PDF — 6-part arrangement strip, four-step profile process, MS/DI/HDPE/RCC material cards, 6-step construction methodology with fabrication photo, 4 testing/handover stages, CTA. Anchor handler updated to coexist with hash routing (skips "#/..." links, navigates home for section anchors).
- 2026-11: Division B polish (user request) — arrangement cards made equal-height with glassmorphism (blur 14px, translucent gradient, inset highlight); profile design steps rebuilt as detailed glass panels matching the PDF exactly (Step 1 Survey: tools+activities, Step 2 Alignment: considerations, Step 3 Hydraulic design: discharge/losses/pump head/pressure, Step 4 Longitudinal profile: key elements/axes/HGL requirement).
- 2026-11: Division B completed with remaining PDF slides — added "Profile checks before issue" (6 quality-gate checks, slide 7) and "What appears on the profile sheet" (8 drawing components + AutoCAD profile sheet deliverable panel, slide 8) after materials; "Trenching, laying & jointing" (6 field steps, slide 10) and "Intake & pump house works" (5 numbered activities + shop-pumps photo, slide 11) after construction. Division B now mirrors the full PDF.

## Prioritized backlog
- P0: Upload `/app/frontend/build` contents to cPanel `public_html` (user action; instructions provided in handoff).
- P1: Replace placeholder copy, testimonials, phone/email/address and images with real company content when provided.
- P1: Add real logo/favicon assets when provided.
- P2: Optional server-side form handling (PHP mail script or backend) if mailto is not acceptable.
- P2: SEO extras (OG/Twitter meta tags, sitemap.xml, robots.txt) when domain goes live.

## Next tasks
1. User uploads build folder to cPanel and confirms the live site.
2. Swap in real content/assets on user request.
3. Re-run `yarn build` after any content change to regenerate the cPanel bundle.
