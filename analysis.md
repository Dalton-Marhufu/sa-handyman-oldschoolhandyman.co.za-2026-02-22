# South African Handyman Website Redesign Analysis

## Selected Business
- **Business name:** Old School Handyman
- **Website URL:** https://oldschoolhandyman.co.za/
- **Industry:** Handyman / General Maintenance (South Africa)
- **Selection reason:** Real, live South African handyman business site with significant UX and conversion issues; overall design score below the 6/10 threshold.

## Lead Contact Details (Extracted)
- **Phone:** +27 73 636 0496
- **Email:** martin@oldschoolhandyman.co.za
- **Physical address / service area:** 794 Ben Swart Street, Villieria, Pretoria (also listed as 794 Ben Swart St, Pretoria)
- **Owner / contact name:** Martin Swart (founder, named in About content)

---

## Business Overview
Old School Handyman provides general handyman and maintenance services including renovations, building maintenance, project management, plumbing/electrical support, painting, and waterproofing. The business positions itself around old-school reliability and has operated since 2007, with founder involvement in projects.

---

## Design Audit (7 Criteria)
Scoring scale: **0 = very poor, 10 = excellent**

1. **Mobile responsiveness — 4/10**  
   The page renders on mobile, but long text-heavy sections, dense spacing, and legacy layout patterns make scanning difficult and reduce usability.

2. **Clear CTA (phone/button visible in header) — 5/10**  
   Phone and email are visible high on page, but CTA hierarchy is weak and not implemented as a modern sticky conversion header.

3. **Trust signals (certifications/reviews/guarantees) — 5/10**  
   Testimonials and “founded” history exist, but trust proof is inconsistently presented and lacks structured badges/guarantees near first decision points.

4. **Colour and typography quality — 4/10**  
   Outdated visual styling, inconsistent typographic rhythm, and weak brand polish hurt perceived professionalism.

5. **Visual hierarchy and section structure — 3/10**  
   Repetitive headings, uneven section weight, and poor content prioritization make key actions harder to find.

6. **Conversion flow (enquiry/contact ease) — 4/10**  
   Form exists, but flow is not guided. Observed invalid reCAPTCHA message creates trust and completion friction.

7. **Modern layout (responsive grid, no table-like legacy composition) — 4/10**  
   Site feels template-heavy and legacy in structure; limited modern card/grid composition for service-led conversion.

---

## Overall Score
- **Overall design score: 4.1/10**

(Complies with requirement: discard sites above 6/10; selected site is below threshold.)

---

## Top 5 Priority Fixes (Ranked by Conversion Impact)
1. **Implement sticky phone + primary quote CTA in header**  
   Keeps high-intent action paths visible at all times.
2. **Rebuild hero with one clear value proposition and dual CTAs**  
   Reduces confusion and speeds first-contact decisions.
3. **Add trust bar immediately under hero with concrete credibility signals**  
   Improves confidence and lowers bounce.
4. **Restructure services into modern outcome-focused cards**  
   Helps users quickly identify relevant help and proceed.
5. **Fix contact funnel with streamlined form and reliable success state**  
   Prevents avoidable drop-off from form errors and uncertainty.

---

## Redesign Rationale and Approach
This redesign uses a distinctive **“Blueprint & Toolbox”** visual concept tailored to handyman services: strong slate-blue foundation with assertive orange action accents, technical grid textures, and structured conversion hierarchy.

### Approach highlights
- Mobile-first architecture for urgent service intent
- Conversion-first navigation and CTA strategy
- Strong hierarchy and scan-friendly content blocks
- Early trust cues and proof-driven messaging
- Lightweight modern interactions (scroll reveal, counters, async form feedback)

### Demo deliverables built
- Sticky nav with visible phone + CTA
- Hero with headline, subheadline, dual actions, animated counters
- Trust bar with 4+ credibility signals
- Services cards (4) with hover states
- Why Us section + differentiators
- How It Works (4 steps)
- Testimonials (3) with star ratings
- Service areas section
- Contact section with required fields
- Footer with links/contact/social placeholders
- Fixed bottom-right call button
- IntersectionObserver reveal animations
- requestAnimationFrame counter animation
- Responsive hamburger menu
- Simulated async form success state
