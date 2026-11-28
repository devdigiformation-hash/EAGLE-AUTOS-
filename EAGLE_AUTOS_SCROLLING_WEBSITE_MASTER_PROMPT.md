# EAGLE AUTOS — COMPLETE CINEMATIC SCROLLING WEBSITE MASTER PROMPT

**For:** Google Antigravity / AI coding agent  
**Project:** EAGLE AUTOS — Pakistani automotive repair workshop  
**Purpose:** Build a polished, production-ready, mobile-first, responsive automotive workshop website using four owner-supplied cinematic video assets.  
**Language of website:** English by default, with text centralized for easy future Urdu localization.  
**Status:** Implementation instructions; inspect supplied files and report missing inputs before making irreversible changes.

## 1. ROLE AND WORKFLOW
Act as a senior React/frontend engineer, motion designer, performance specialist, accessibility engineer, and QA tester. First inspect the existing repository (if any), approved EAGLE AUTOS logo, reference images, four videos/frame ZIPs, and any supplied company/contact information. Produce a brief inventory and flag conflicts. If this is a new project, scaffold only after the owner authorizes implementation. Never invent business address, phone, WhatsApp number, map pin, opening hours, certifications, ratings, reviews, prices, client logos, or real-world photos of the actual garage. Do not deploy or publish without owner approval.

## 2. BRAND AND AUTHENTICITY
- Business display name: **EAGLE AUTOS**.
- Use the **exact supplied, owner-approved EAGLE AUTOS logo** as the single source of truth. Do not redraw, alter, distort, or substitute it. Preserve its black background, white car silhouette and EAGLE lettering, red AUTOS lettering and white tagline where present in the supplied logo. Build a distinct, attractive, premium-but-approachable website (not a recoloured GM AUTO clone) around charcoal/near-black, vivid red, white, and restrained light neutrals; avoid a completely black, gloomy site. Ensure strong text contrast.
- Show a believable **small-to-medium Pakistani garage**, NOT a luxury showroom or huge industrial hall. No hydraulic vehicle lifts in generated visuals; use only actual approved media.
- Website footage is illustrative unless verified as actual workshop footage. Do not claim generated mechanics or garage scenes are the actual staff or premises.
- All **newly generated people in site imagery/video references** should be adult male mechanics, per the owner's visual brief. Do not impose gender restrictions on hiring or customer eligibility.
- No fake logo placement on tools, monitors, parts, cars, or random objects. Header logo top-left only as the primary website logo; existing approved wall signage inside supplied video can remain. Avoid a second decorative hero logo.
- No debug overlays, frame counts, FPS counters, percentage-scrub labels, progress indicators, or developer controls in public UI.

## 3. AUTHORITATIVE VIDEO / SECTION ORDER
Owner will supply the final videos and/or frame-sequence ZIPs. **Do not invent missing video frames.** The four sections and durations are:

| Order | Service / scene | Approved duration | Layout |
|---|---|---|---|
| VIDEO_01 | Mechanical & Suspension — black Toyota Land Cruiser and silver Honda City circa 2000 | **15 seconds** | Full-viewport hero |
| VIDEO_02 | Electrical, Computer Diagnostics & AC — white Toyota Fortuner AC servicing and black BMW diagnostics | **10 seconds** | Zigzag 1 |
| VIDEO_03 | Denting & Bumper Repair — black Audi paintless dent removal and older silver Suzuki Cultus bumper preparation | **10 seconds** | Zigzag 2 |
| VIDEO_04 | Painting & Body Finishing — black Mercedes-Benz masked spray painting and silver Toyota Corolla filler/sanding | **10 seconds** | Zigzag 3 |

Total approved source duration: 45 seconds. Actual supplied footage is authoritative; flag any mismatch before integration. Do not add extra video sections or reuse GM AUTO assets. AC and electrical services share VIDEO_02 but may have separate detailed service pages. Preserve the exact logo tagline: "...trust us with your car".

## 4. EXACT SCROLL-DRIVEN CINEMATIC BEHAVIOR
Build a **true scroll-scrubbed, center-pinned image-sequence experience**, not autoplay videos masquerading as scroll-controlled scenes.

1. Inspect each supplied source with ffprobe (or equivalent) and record exact duration, resolution, FPS/VFR, codec, orientation, and frame timestamps. Validate that it matches the intended 15s/10s concept; if not, report the discrepancy rather than silently stretching or inventing frames.
2. Prefer frame sequences exported from the approved final video at suitable quality. If the owner provides a ZIP of frames, inspect ordering, gaps, dimensions, duplicates, and count. Use real frame counts, not assumptions. Preserve original 16:9 aspect ratio.
3. Use timestamp-based frame extraction if processing video. Choose an appropriate target FPS / sampling density for responsive performance while maintaining fluid motion. Generate optimized responsive images (e.g. WebP/AVIF when safe) with a documented fallback; preserve high-quality source masters separately. Do not introduce compression blur, banding, flicker, or frame reorder.
4. **Hero:** full usable viewport height on desktop and mobile, below/aware of sticky header and safe areas. Image sequence fills the stage with appropriate `object-fit: cover`, intentional focal point, and subtle gradient overlay so left-aligned hero headline and CTAs are readable. Do not hide key mechanics or cars behind copy. Use sensible mobile cropping and layout, never force desktop text sizes onto mobile.
5. **Other three videos:** alternate left/right zigzag composition on desktop, with cinematic visual panel and corresponding service copy; stack naturally on mobile. Keep the pinned visual centered in the safe viewport region **below the header**. Avoid sticky overlap, giant empty scroll gaps, and horizontal overflow.
6. When entering a scene: normal scrolling → visual pins at safe viewport center → scroll distance maps monotonically through **every approved frame** → after the last frame, pin releases and normal scrolling continues. Scrolling upward reverses frames accurately. No jumps to frame 0, looping, frame skipping from incorrect indexing, blank frames, or stuck sections.
7. Calculate scroll progress from measured section geometry, not fixed screen-height guesses. Handle resize, orientation change, mobile browser bars, reduced viewport, back/forward navigation, and refresh mid-section. Use `ResizeObserver` or equivalent appropriately, and ensure cleanup of listeners/observers.
8. Use `requestAnimationFrame` for drawing and efficient progress updates; avoid re-rendering React on every scroll pixel. Preload a small window of frames near the active index and progressively load the rest; limit memory and network pressure. Use canvas or performant image rendering with correct DPR scaling and resize handling. Do not attempt to eagerly load thousands of full-resolution frames at once.
9. Add a still-frame fallback if JavaScript is unavailable, images fail, or `prefers-reduced-motion` is enabled. For reduced motion, present a stable representative frame and let the page scroll normally without trapping users.
10. Videos should be **completely silent**: no background music, speech, voice-over, tool sounds, or ambient audio. Frame sequences inherently contain no audio. Do not introduce audio players.
11. No visible playback UI, frame labels, progress counters, developer badges, or debug information.
12. Do not use unsupported 4K/8K claims. Export at the best **native supported** resolution, prioritize tack-sharp presentation without overcompression.

## 5. SITE ARCHITECTURE
Build a clean, navigable responsive site with:

### Global header
- Exact logo at upper-left; Home, Services, About, Contact navigation; prominent **WhatsApp / Get a Quote** CTA only when a verified number is provided.
- Sticky but compact header with safe scroll offsets. Accessible mobile menu, keyboard operation, and visible focus states. Do not duplicate the logo in hero.

### Home page
- **Hero / VIDEO_01:** 15-second mechanical sequence, strong headline such as **“Expert Care for Every Drive”**, concise subtext, **Explore Services** and **Get a Quote** actions (wire only to working destinations). Keep the left-side copy legible over video.
- **VIDEO_02 Electrical, Diagnostics & AC:** OBD scanning, wiring, sensors, AC compressor/condenser, leak and pressure checks, refrigerant recovery/recharge, cooling coil and heater core services. Only describe confirmed capabilities.
- **VIDEO_03 Denting & Bumper:** Paintless dent repair where suitable, conventional dent repair, body filler and plastic bumper repair.
- **VIDEO_04 Painting & Body Finishing:** sanding, primer, masking, colour matching, spray painting and finishing.
- Additional concise trust/quality section with **process-based** claims only (e.g., inspection, explanation, repair, final check), not fabricated statistics.
- Contact/quote CTA and footer.

### Dedicated pages or accessible sections
- **Services** index linking to all service categories (four cinematic sections, with separate AC and electrical detail pages if useful).
- Optional individual service pages for Mechanical & Suspension, Electrical & Diagnostics, AC, Denting & Bumper, Painting; each should have useful service details, relevant media/still, and an enquiry CTA. Avoid thin duplicate pages.
- **About** with truthful, generic introduction and editable placeholders for verified business facts.
- **Contact** with verified phone/WhatsApp/address/hours only after supplied; working enquiry form if a real submission backend is configured.
- Privacy page appropriate to actual contact data processing. Do not fabricate legal details.

## 6. SERVICE CONTENT — DETAILED SCOPE
**Mechanical:** engine inspection, routine mechanical repairs, engine performance diagnosis, suspension/shock absorbers, rear suspension, steering and related wear components, brake inspection where confirmed as offered.

**Electrical & scanning:** OBD-II diagnostic scan, ECU fault-code review, wiring harness checks, sensors, electrical circuits, battery/charging/start systems only if confirmed as offered; diagnosis for rough running/misfire rather than a guarantee of instant repair.

**Car AC:** cooling performance, compressor and condenser, hoses, refrigerant pressure/leaks, compliant refrigerant recovery/recharge, evaporator/cooling coil, heater core and dashboard removal when required. Distinguish AC cooling and heater repairs clearly.

**Denting & bumper:** PDR/dry dent removal without damaging intact paint when feasible; conventional dent pulling, filler, surface shaping for damaged paint; bumper plastic crack/damage repair. Clearly distinguish from final paint spraying.

**Painting:** repaired body surface preparation, sanding, filler, primer, protective newspaper/plastic masking, colour-matched spraying and finishing. Show believable damaged/prepared cars, not arbitrary brand-new vehicles being repainted.

## 7. DESIGN / RESPONSIVENESS
- Premium automotive identity: restrained red and white accents, strong typography, light/dark section contrast, subtle red accents, clean spacing, professional buttons, restrained shadows.
- Desktop: 1440px, 1280px, 1024px; tablet: 768px; mobile: 430px, 390px, 360px and narrow devices. No clipping, overlap, squashed images, text hidden by fixed header, or horizontal scrolling.
- Use fluid CSS (`clamp`, grid/flex, responsive breakpoints), accessible font sizes and contrast. Respect notch/safe areas and touch target sizes.
- Zigzag panels should be balanced and not overpower the text. Keep animations subtle outside scroll sequences.
- Make CTAs prominent without placing text over visually busy parts of video. Support portrait phones without awkward cropping.

## 8. FUNCTIONAL REQUIREMENTS
- Navigation, service links, anchor scrolling, mobile menu, footer links all work.
- Persistent bottom-right **WhatsApp button** with correct `wa.me` URL **only after the owner provides and verifies the real WhatsApp number**; until then show a clearly flagged configuration placeholder or hide the live action. Never invent a number.
- Quote/contact form: validate name, contact method, service selection, message; provide accessible error/success states. Never claim a message was delivered without a working backend. Protect from spam and keep personal data secure.
- Any click-to-call, maps, hours, and location must use verified owner data; no invented street address or map pin.
- Buttons and links must not be decorative dead ends.

## 9. SEO / AEO / PERFORMANCE / ACCESSIBILITY
- Unique page titles/meta descriptions, one logical H1 per page, semantic headings, canonical URLs after verified domain, robots and sitemap after final routes are approved.
- LocalBusiness / AutoRepair structured data only for **verified** business facts. Do not fabricate reviews, star ratings, opening hours, or address. Provide concise service-answer sections and descriptive image alt text.
- Responsive image delivery, lazy loading for below-fold assets, code splitting, image placeholders, prefetch strategy, caching policy, and minimal layout shift.
- Check Core Web Vitals (LCP, CLS, INP), total transfer sizes, memory pressure, frame loading latency and mobile scrolling smoothness.
- WCAG-minded keyboard access, focus visibility, labels, meaningful alt text, sufficient contrast, reduced-motion fallback, no keyboard traps.
- No exposed secrets or insecure form endpoints. Do not insert fake testimonials, stock client claims, or unsupported guarantees.

## 10. REQUIRED TECHNICAL QA
Test all four scroll sections on desktop and real/mobile-emulated viewports:
- Hero loads first frame promptly and transitions smoothly with scroll.
- Every sequence reaches its first and final frame; reverse scroll works.
- Pin starts and releases correctly without sticky-header overlap.
- No white/black flashes, blank frames, flickering, broken URLs, duplicated frames, bad frame ordering, frozen canvas, image stretch, or inconsistent aspect ratios.
- No overflow or UI overlap at 360/390/430/768/1024/1440 widths.
- Browser back/forward, reload mid-scroll, resize, rotation, and slow-network behaviour.
- Reduced-motion and no-JS fallbacks.
- WhatsApp, enquiry form, navigation, CTA and footer functionality.
- Browser console errors, missing assets, accessibility issues, and mobile performance.

## 11. REQUIRED DELIVERABLES
1. Initial source/asset audit and list of missing inputs.
2. A documented, maintainable website implementation using the project's existing framework where practical (prefer React + Vite if starting fresh; do not rewrite an existing stable stack unnecessarily).
3. Central configuration for logo, contact details, services, and all four sequence assets/durations.
4. Reusable, tested `ScrollSequence` component and mobile-responsive zigzag sections.
5. Frame manifest per video: source, approved duration, actual source duration, selected frame timestamps/count, dimensions, optimized output paths and validation status.
6. QA report listing tested viewports, functional checks, performance findings, and any remaining blockers.
7. Exact run/build commands and a clear owner review checklist.

## 12. HARD RESTRICTIONS
- Do not use another company's logo, branding, website content, phone number or media.
- Do not change the four-video order or approved durations without asking.
- Do not add a fifth video or separate bumper sequence.
- Do not replace supplied videos with generic stock assets.
- Do not fabricate source frames, reviews, addresses, team biographies, pricing, awards or certifications.
- Do not add hydraulic lifts, enormous luxury workshop scenes or fake machinery.
- Do not show women in newly generated cinematic workshop visuals, per approved creative direction.
- Do not add background music or any audio.
- Do not expose technical overlays to customers.
- Do not deploy until owner reviews and approves.

## 13. OWNER INPUTS REQUIRED BEFORE FINAL PUBLICATION
- Final approved EAGLE AUTOS logo file.
- Five final video files or verified image-sequence ZIPs.
- Real WhatsApp / phone number, email, physical location and opening hours (if they should appear).
- Approved domain and hosting target.
- Confirmation of exact service offerings and any service-specific claims.

**EXECUTION ORDER:** Inspect assets → report discrepancies/missing data → obtain necessary approvals → build responsive pages and scroll sequences → integrate actual approved media → run desktop/mobile functional and performance QA → present preview and audit report → wait for explicit deployment approval.

## 14. EAGLE AUTOS-SPECIFIC VISUAL QA
- Suggested palette: #0B0B0D, #18181B, #E31B23, #FFFFFF; sample the approved logo for final accent colour. Use red sparingly, no gold theme.
- Verify all eight approved vehicles across the four sequences; no hydraulic lifts or hoists in any frame. Do not regenerate footage without permission.
- Desktop zigzag: video left/copy right, then video right/copy left, then video left/copy right. On mobile use a consistent reading order and keep all content reachable.
- Verify all four ZIPs before implementation; do not infer file order from upload order alone.
- Keep a last successfully decoded frame visible while the next frame loads; never clear the canvas before a replacement is ready.
- The approved logo may be cropped non-destructively to remove excess empty black margins for header sizing; do not change artwork or tagline.
