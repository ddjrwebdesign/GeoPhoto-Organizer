# Task 06: Technical SEO — Schema, Sitemap, Core Web Vitals & NAP

**Workstream:** Technical SEO
**Phase:** 1 (audit steps) → Phase 2 (implementation)
**Estimated time:** 4–6 hours
**Prerequisites:** Task 03 (Website Cleanup) must be complete before implementation steps.

---

## Context

The Dana Dean Roofing website currently has no visible LocalBusiness structured data on the homepage, and the site has not been audited for Core Web Vitals or NAP consistency across directories. These are standard technical cleanup items that, while not individually dramatic ranking factors, collectively signal a well-maintained, trustworthy web presence to Google.

One critical policy note: **do not add `aggregateRating` schema to the business's own testimonials page.** Google prohibits self-serving star-rating markup for LocalBusiness entities. This will not win rich results and risks a manual action.

The full strategy is in `../Dana_Dean_Roofing_Strategy.md`.

---

## Access Required

- CMS login or direct access to theme/template files
- Google Search Console access
- Access to install or edit a schema plugin (if WordPress: Rank Math, Yoast, or Schema Pro; otherwise edit the HTML `<head>` directly)
- PageSpeed Insights (free, no login)
- Screaming Frog SEO Spider free tier (optional but useful for crawl audit)

---

## Part A: Structured Data (Schema Markup)

### Step 1 — Implement LocalBusiness Schema on the Homepage

Add the following JSON-LD schema block to the `<head>` of the homepage only (not sitewide, unless using a plugin that handles this cleanly).

```json
{
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "name": "Dana Dean Roofing Company",
  "url": "https://www.yourdomain.com",
  "telephone": "+1-XXX-XXX-XXXX",
  "description": "Dana Dean Roofing Company has served Raleigh, NC and surrounding areas for over 35 years. Family owned. Hand-nailed roofing systems. 10-year transferable warranty.",
  "areaServed": [
    "Raleigh", "Cary", "Apex", "Wake Forest", "Clayton", "Garner",
    "Fuquay-Varina", "Holly Springs", "Knightdale", "Morrisville",
    "Wendell", "Zebulon", "Smithfield", "Rolesville", "Angier",
    "Willow Spring", "Archer Lodge", "Wilson's Mills", "Selma", "Benson"
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/[page-name]",
    "https://www.google.com/maps?cid=[GBP-CID-number]"
  ]
}
```

**Instructions:**
1. Replace all placeholder values with real data (phone, URL, social links, hours).
2. Update `openingHoursSpecification` to match the actual GBP hours exactly.
3. If the business is a pure service-area business (no storefront), **do not** include the `address` property. If it is a hybrid, add:
```json
"address": {
  "@type": "PostalAddress",
  "streetAddress": "123 Example St",
  "addressLocality": "Raleigh",
  "addressRegion": "NC",
  "postalCode": "27601",
  "addressCountry": "US"
}
```
4. Validate the schema at [schema.org/validator](https://validator.schema.org) or Google's Rich Results Test before publishing.
5. After publishing, use Search Console **URL Inspection** to confirm Google can see the structured data.

### Step 2 — Do NOT Add These Schema Types
The following schema uses are explicitly prohibited or counterproductive for this site:

| Schema Type | Why to Avoid |
|---|---|
| `aggregateRating` on testimonials page | Google prohibits self-serving star ratings for LocalBusiness pages |
| `Review` schema for customer testimonials displayed on your own site | Same prohibition |
| `FAQPage` schema (use with caution) | Google has reduced FAQ rich result display; only use if FAQs are genuinely comprehensive |

### Step 3 — Add Service Schema to Money Pages (Optional but Recommended)

On each main service page (Replacement, Repair, Inspection), add a basic `Service` schema block:

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Roof Replacement",
  "provider": {
    "@type": "RoofingContractor",
    "name": "Dana Dean Roofing Company",
    "url": "https://www.yourdomain.com"
  },
  "areaServed": {
    "@type": "City",
    "name": "Raleigh"
  },
  "description": "Residential roof replacement using hand-nailed shingle systems. Backed by a 10-year transferable craftsmanship warranty."
}
```

Adapt `serviceType` and `description` for each page.

---

## Part B: Sitemap

### Step 4 — Verify and Update XML Sitemap

1. Visit `yourdomain.com/sitemap.xml` and review the current sitemap.
2. Confirm all of the following pages are included:
   - Homepage
   - All 4 money pages (Replacement, Repair, Inspection, Commercial)
   - All published city pages
   - All blog posts with real content
3. Confirm the following pages are **not** in the sitemap:
   - Deleted or redirected placeholder pages
   - Any page with `noindex` meta tag
   - Admin, login, or utility pages (`/wp-admin/`, `/checkout/`, etc.)
4. If using a WordPress SEO plugin (Rank Math, Yoast): verify the plugin is generating the sitemap correctly and submit it.
5. In Google Search Console → **Sitemaps** → submit the sitemap URL.

### Step 5 — Review robots.txt

1. Visit `yourdomain.com/robots.txt`.
2. Confirm the file does not block:
   - `/` (homepage)
   - Service page directories
   - City page directories
   - Blog directory
3. Confirm the file does block:
   - `/wp-admin/`
   - `/wp-includes/`
   - Any staging subdirectory

---

## Part C: Core Web Vitals

### Step 6 — Run PageSpeed Insights Audit

1. Go to [PageSpeed Insights](https://pagespeed.web.dev).
2. Enter the homepage URL. Run the test.
3. Record scores for both **Mobile** and **Desktop**.
4. Note the three Core Web Vitals metrics:
   - **LCP** (Largest Contentful Paint): target < 2.5 seconds
   - **CLS** (Cumulative Layout Shift): target < 0.1
   - **INP** (Interaction to Next Paint): target < 200ms
5. Repeat for the top Raleigh service page.

### Step 7 — Fix the Most Common Issues

Address these in order of impact:

| Issue | Fix |
|---|---|
| Large uncompressed images (most common on photo-heavy roofing sites) | Convert all images to WebP format. Compress to <200 KB per image. |
| No lazy loading on images below the fold | Add `loading="lazy"` attribute to all `<img>` tags that are not in the hero |
| Render-blocking CSS or JS | Move non-critical scripts to load after the page renders (`defer` or `async` attributes) |
| No explicit image dimensions | Add `width` and `height` attributes to all `<img>` tags to prevent CLS |
| Large hero image | Compress the hero image specifically — it is the most common LCP bottleneck |

If the site is on WordPress:
- Install a caching plugin (WP Super Cache or W3 Total Cache) if one is not already active.
- Install Imagify or Smush for automatic image compression and WebP conversion.
- Use a CDN (Cloudflare free tier is sufficient for a local service business).

### Step 8 — Confirm HTTPS

1. Visit the homepage in a browser and confirm the padlock icon is present.
2. Test `http://yourdomain.com` — it should automatically redirect to `https://`.
3. Check for mixed-content warnings: open Chrome DevTools → Console → look for any `http://` resource warnings on `https://` pages.
4. Fix any mixed-content resources by updating their URLs to `https://`.

---

## Part D: NAP Consistency

NAP = Name, Address (or service area), Phone Number. Inconsistent NAP across directories weakens local authority signals.

### Step 9 — Audit Top Directories

Check the business listing on each of the following. Record what is currently listed.

| Directory | Current Name | Current Phone | Current Category | Notes |
|---|---|---|---|---|
| Google Business Profile | | | | (Set in Task 01) |
| Bing Places | | | | |
| Yelp | | | | |
| Angi (formerly Angie's List) | | | | |
| HomeAdvisor | | | | |
| Better Business Bureau | | | | |
| Houzz | | | | |
| Facebook Business Page | | | | |
| Nextdoor | | | | |

**Correct values to use everywhere:**
- **Name:** `Dana Dean Roofing Company` (exact)
- **Phone:** [primary business phone number — one number only]
- **Service area:** Raleigh, NC and surrounding areas (or list cities)
- **Category:** Roofing contractor

### Step 10 — Fix All Mismatches

For each directory with a mismatch:
1. Log in (or create an account if the listing is unclaimed).
2. Claim the listing if not already claimed.
3. Update the name, phone, and category to match exactly.
4. Remove duplicate listings if more than one exists for the same business.

**Priority order for fixes:** Google (done in Task 01) → Bing → Yelp → Angi → BBB → others.

---

## Part E: Final Checks

### Step 11 — Canonical Tags

1. Using browser DevTools or a crawler, check that every page has one canonical tag pointing to its own URL.
2. Confirm no page has a self-referencing canonical pointing to a different URL (this can happen after CMS migrations).
3. Confirm paginated pages (blog, photo galleries) have correct `rel="next"` / `rel="prev"` or canonical setup.

---

## Done When

- [ ] LocalBusiness (RoofingContractor) schema implemented on homepage and validated
- [ ] Service schema added to Replacement, Repair, and Inspection pages
- [ ] No prohibited schema types (aggregateRating for own reviews) present on the site
- [ ] XML sitemap verified and submitted to Search Console
- [ ] robots.txt verified — correct pages blocked, correct pages accessible
- [ ] PageSpeed Insights scores recorded for mobile and desktop
- [ ] All images converted to WebP and compressed below 200 KB
- [ ] HTTPS enforced sitewide with no mixed-content warnings
- [ ] NAP audited across 8+ directories; all mismatches corrected
- [ ] Canonical tags verified on all key pages

---

## Notes and Decision Points

- **Schema validation is mandatory** before publishing. An invalid JSON-LD block can cause errors in Search Console and is worse than no schema.
- **Core Web Vitals impact:** On a local roofing site, image compression is almost always the single biggest win. Do this before any other performance fix.
- **NAP fix timing:** Bing Places and Yelp corrections can take 1–4 weeks to reflect publicly. Fix them early in the project, not at the end.
- **Duplicate listings:** If you find duplicate GBP listings or duplicate Yelp listings for Dana Dean, do not delete the duplicates yourself without confirming with the business owner which is the primary listing. Deleting the wrong one can cause ranking drops.
