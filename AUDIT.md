# Website Review — next-property.com

Prepared for: NEXT (NEXT Group) · Real-estate development
Reviewed page set: homepage, /ge/contacts, project & section pages

---

## Summary

NEXT has a strong brand and an genuinely impressive portfolio — Radisson Blu and
Wyndham branded residences across four countries. The current website doesn't yet
do that brand justice. It's built on **Tilda**, a drag-and-drop website builder.
Tilda is fine for a quick brochure, but for a developer selling six- and
seven-figure residences to an international, multi-language audience, it caps four
things that directly affect leads: **speed, SEO, accessibility, and conversion.**

Below is what's holding the current site back, and what a purpose-built version
fixes. I've already built a working redesign of the full site (link in the email)
so you can see the difference rather than take my word for it.

---

## 1. Performance (speed)

**Now:** Tilda injects large, generic JS/CSS bundles into every page and renders
content after load. Combined with heavy media — including the live property camera
feeds — pages are slow to become interactive, especially on mobile and on slower
connections in your non-EU markets. Slow pages lose buyers before the first
photo loads, and Google now ranks partly on these Core Web Vitals.

**Rebuilt:** A custom Next.js build renders the page on the server and ships
minimal JavaScript. Target: sub-2s loads and 90+ Core Web Vitals on mobile —
typically a 2–4× improvement over a comparable Tilda site.

## 2. SEO

**Now:** Builder-generated markup gives you limited control over the things
search engines actually read — semantic structure, metadata per page, and
**structured data**. For a property developer chasing organic leads, the absence
of `RealEstateAgent` / `Residence` schema is real money left on the table:
it's what lets Google show rich results for your projects.

**Rebuilt:** Clean semantic HTML, per-page titles/descriptions, Open Graph for
social sharing, and JSON-LD structured data on the organisation and every
project. Proper multi-language SEO (one indexable URL per language, with
`hreflang`) instead of the builder's limited handling.

## 3. Accessibility

**Now:** Drag-and-drop sites routinely fail basic accessibility — colour
contrast, keyboard navigation, image alt text, form labels. Beyond being the
right thing to do, this is increasingly a legal expectation in the EU markets
you sell into, and it overlaps heavily with SEO.

**Rebuilt:** Built to WCAG basics from the start — focus states, labelled forms,
keyboard-operable menus, a skip link, and reduced-motion support.

## 4. UX & conversion

**Now:** The path from "interested" to "talking to your sales team" is longer
than it needs to be, and the experience doesn't feel as premium as the product.

**Rebuilt highlights:**

- A faster, more premium feel that matches a five-star branded residence.
- **An AI property assistant** (the standout addition): visitors can ask in
  plain language — "2-bed in Batumi under $150k", "which projects are
  Radisson-branded?", "what ROI can I expect?" — get an instant, accurate answer,
  and book a viewing. It works 24/7, in any language, and captures leads your
  current contact form can't. This is the kind of feature that sets a developer's
  site apart from every competitor in the region.
- Live project filtering by location and status.
- A clearer enquiry flow on every project and a unified contacts experience.

## 5. Ownership & maintainability

**Now:** On Tilda you're renting your website on someone else's platform —
limited control, ongoing subscription, and a ceiling on what you can build next.

**Rebuilt:** You own the codebase. It deploys to fast global hosting, costs less
to run at your scale, and can grow — owner dashboards, CRM integration, payment
plans, more AI — without hitting a platform wall.

---

## What I've prepared

A fully working redesign of the NEXT site — homepage, all project pages, investment,
property management, about, news and contacts — plus the AI property assistant,
built in Next.js. It's a concept demo (not affiliated with NEXT), made so you can
judge the difference directly.

*Note: figures and project details in the demo are representative placeholders;
the live build would use your real data, renders and copy.*
