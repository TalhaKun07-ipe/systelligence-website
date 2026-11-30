# CLAUDE.md: Systelligence landing page build

You are building the new homepage for **Systelligence** (systelligence.io), a GTM engineering firm for legal tech companies that sell to small and mid-size law firms. The page has one job: get visitors to book a free 15-minute call.

## Source files (read these first, in this order)

1. `systelligence-landing-page-copy.md`: the **single source of truth** for all page copy, section order, buttons and design notes.
2. `case-method-flow.html`: a working prototype of the animated CASE Method component (section 4). Open it in a browser to see the intended behaviour. Port it into the site; do not iframe it.

If anything in this file conflicts with the copy file, the copy file wins for **words**, and this file wins for **how to build**.

## Non-negotiable rules

1. **Use the copy word for word.** Do not rewrite, shorten, "improve" or add marketing lines. If a line seems wrong, leave it and list it in your final report.
2. **Lines starting with "Note:" are build instructions.** Never render them on the page.
3. **Labels in bold like "Section heading", "Subhead", "Under the button", "Button:" are field names,** not page text. Render only the content that follows them.
4. **[Square-bracket] text is a placeholder.** Never render brackets on the live page. Put each placeholder in `site.config` (below) and hide the element until a real value exists.
5. **Never invent content:** no testimonials, client logos, stats, reviews, ratings, "trusted by" claims or screenshots. The proof wall stays empty (hidden) until real screenshots are added.
6. **One conversion goal.** Every button and CTA link opens the same booking URL from config. No other forms on the page.
7. **No extra sections.** Build exactly the 11 page sections in the copy file, in that order. Section 12 (booking flow and emails) is not a page section; see "Booking" below.

## Tech approach

- Use the project's existing stack if there is one. If starting fresh: **Next.js (App Router) + TypeScript + Tailwind CSS**, statically exported, no backend needed.
- No heavy UI or animation libraries. The CASE flow is plain SVG + a small `requestAnimationFrame` loop (as in the prototype). Use CSS for all other motion.
- Fonts: one sans family for the whole page (the prototype uses Inter Tight for headings and Inter for body; keep that unless the brand says otherwise). Self-host or use `next/font`.

## site.config (single file for every editable value)

Create one config file (e.g. `src/site.config.ts`) holding:

```ts
export const site = {
  bookingUrl: "",            // Calendly or Cal.com link. Every CTA uses this.
  foundingSpotsTotal: 10,
  foundingSpotsLeft: 7,      // Must always be true. Founder updates this by hand.
  vslUrl: "",                // Hero video. Empty = show thumbnail placeholder area hidden, keep hero layout intact.
  vslThumbnail: "",
  proofScreenshots: [] as { src: string; alt: string }[], // Empty = hide the whole proof section.
  footer: { email: "", linkedin: "", postalAddress: "" }, // Empty = hide that item.
  analytics: { enabled: false },
};
```

Render "Founding client pricing: {left} of {total} spots left" from config, never hard-coded.

## Design direction

- Calm, engineered, trustworthy. Buyers are legal tech founders who sell to cautious lawyers, so: no hype styling, no neon, no gradients, no stock photos of gavels or handshakes.
- White (or near-white) background, near-black ink, **one** accent colour (prototype uses ultramarine `#1d2bd8`), plus a muted red used only for "Rejected" in the CASE flow and green only for "Your calendar" / success states.
- Generous whitespace, max content width about 1200px, cards with one consistent corner radius and 1px borders.
- Must support light and dark mode via `prefers-color-scheme`.
- Headings sentence case. Body 16–17px, nothing under 13px.

## Section-by-section build spec

Follow the copy file for the words. This is what to build for each section.

1. **Sticky header + hero**
   - Sticky header: logo text, anchor links (The CASE Method · Offers · Guarantee · FAQ) smooth-scrolling to sections, and a compact CTA button. On mobile, collapse links into a menu and keep the CTA visible.
   - Hero: eyebrow, H1 headline, subhead, primary button, the "Under the button" line, and the guarantee line, all **above the fold** on desktop and on a 390px phone.
   - VSL: click-to-play player beside the text (desktop) or below the button (mobile). Lazy-load the player; show the thumbnail first. Never autoplay with sound. If `vslUrl` is empty, the hero still looks complete without it.
   - There is **no logo/proof strip** in the hero.
2. **Problem:** heading + 4 pain cards (simple line icon, bold line, one sentence). 2×2 grid on desktop, stacked on mobile. No button.
3. **Why the usual fixes fail:** comparison table (3 columns) on desktop; on mobile, turn it into 3 stacked cards, one per option, each listing Cost / Time to first meeting / Knows law firms? / Risk. Then the bridge line, visually leading into section 4. No button.
4. **The CASE Method**
   - Heading, subhead, then a two-option toggle: "Simple view" / "Under the hood".
   - Under the hood = port of `case-method-flow.html`: 4 lanes (C, A, S, E), nodes, connecting paths, moving dots, the highlighted firm chip travelling to "Meeting booked · Tue 10:00", hover/tap info panel. Keep every node label and description exactly as in the prototype.
   - Simple view = 4 cards (letter, title, caption).
   - The 4 captions sit under the diagram, aligned with the lanes.
   - Default: Under the hood on desktop, Simple view below 700px. On mobile, Under the hood scrolls sideways inside its frame.
   - Start animation only when the section enters the viewport (IntersectionObserver); pause when it leaves; disable for `prefers-reduced-motion`.
   - Recolour to the site's accent; place the diagram inside a card matching the offer cards.
   - Then the ownership line, button and the line under it.
5. **Offers:** two cards side by side (stacked on mobile). Card 1 has the "Most popular · We run it for you" label. Each card: italic one-liner, "Runs on the CASE Method.", bullet list, "Best for", button, guarantee line under the button.
6. **Your first 30 days:** a horizontal 4-step timeline with the day/week on each step (vertical on mobile), then the text link "See if you're a fit →" to the booking URL.
7. **Proof:** heading + a screenshot wall: two rows of real screenshots (from `site.proofScreenshots`) scrolling slowly in opposite directions, pausing on hover, static for reduced motion. Each image needs alt text. **If the array is empty, hide the entire section** (heading and button included).
8. **Guarantee:** a visually distinct bordered box or badge treatment, the page's strongest trust moment: heading, body, "What counts as a qualified meeting" list, small print, the System Build guarantee, button.
9. **Pricing:** heading with the live spots count, intro line, the full price table exactly as written (stack into two cards on mobile), value line, "Claim a founding spot" button and the line under it.
10. **FAQ:** accessible accordion (one question per item, keyboard operable, `aria-expanded`). All closed by default.
11. **Final CTA + footer:** heading, body, button, under-button line, guarantee line. Footer: brand line, then email / LinkedIn / postal address only if present in config, and a Privacy policy link (create a simple placeholder privacy page and flag it in your report).

## Booking

- Every CTA opens `site.bookingUrl`. If it's a Calendly or Cal.com link, prefer their popup/inline embed so visitors stay on the page; fall back to opening the link in a new tab.
- The booking questions (name, work email, company website, optional "Anything we should know?") and the confirmation/reminder emails in section 12 of the copy file are configured **inside the booking tool**, not built on the site. Include section 12 in your final report as a setup checklist for the founder.

## Quality bar

- **Responsive:** test at 360, 390, 768, 1024, 1280 and 1440px. Nothing overflows horizontally except the CASE diagram's own scroll frame.
- **Accessibility:** semantic landmarks, one H1, logical heading order, visible focus states, 44px tap targets, colour contrast at least WCAG AA, all motion respects `prefers-reduced-motion`.
- **Performance:** Lighthouse mobile performance 90+, LCP under 2.5s. Lazy-load the video, the CASE component's script and screenshots. No layout shift from the video or fonts.
- **SEO:** title "Systelligence | GTM engineering for legal tech", meta description built from the subhead, Open Graph tags, favicon, `robots.txt`, `sitemap.xml`.
- **Analytics hooks (off by default):** fire named events for `cta_click` (with section name), `vsl_play`, `case_toggle`, `faq_open`, so analytics can be switched on later from config.

## Build order

1. Scaffold the project and `site.config`.
2. Global layout: header, footer, typography, colours, spacing, buttons, cards.
3. Sections 1–3.
4. Section 4 (port the CASE prototype; check it against the prototype side by side).
5. Sections 5–11.
6. Responsive, accessibility and performance pass.
7. Final report.

## Final report (reply with this when done)

- What you built and how to run it locally and deploy it.
- Every value the founder must fill in `site.config`.
- Any copy line you think is wrong (quoted, with section number); you did not change it.
- Anything you couldn't build exactly as specified, and why.
- The booking-tool setup checklist from section 12.
