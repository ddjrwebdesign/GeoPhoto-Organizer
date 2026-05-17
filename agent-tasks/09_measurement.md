# Task 09: Measurement & Reporting

**Workstream:** Analytics & Performance
**Phase:** 1 (setup) → ongoing through Phase 3
**Estimated time:** 2–3 hours to configure; 30–45 min/month for reviews
**Prerequisites:** Task 01 (GBP Setup) and Task 03 (Website Cleanup) should be complete before finalizing tracking setup.

---

## Context

Without measurement, there is no way to know which cities and services are generating leads, which content is driving clicks, or whether the 90-day effort is compounding. The measurement stack for a local roofing business does not need to be complex — but it does need to cover four data sources: GBP Performance, Google Search Console, GA4, and call tracking.

One important note: **Google discontinued GBP chat and call history in 2024.** Do not rely on GBP's native call history as your lead measurement source. Use a dedicated call tracking number or CRM instead.

The full strategy is in `../Dana_Dean_Roofing_Strategy.md`.

---

## Access Required

- Google Business Profile login
- Google Search Console access (with the domain verified)
- GA4 property with tracking code installed on the website
- A call tracking platform (CallRail, WhatConverts, or equivalent) — or at minimum the business CRM

---

## Part A: Google Business Profile Performance

### Step 1 — Access GBP Performance Dashboard

1. Log into [business.google.com](https://business.google.com).
2. Click on **Performance** (or **Insights** depending on interface version).
3. Set the date range to the last 28 days for month-over-month comparisons.

### Step 2 — Track These GBP Metrics Monthly

| Metric | What It Measures | Target Trend |
|---|---|---|
| Searches | How many times the profile appeared in Google Search | Increasing month over month |
| Views on Search | How many unique users saw the profile in Search results | Increasing |
| Views on Maps | How many unique users saw the profile in Maps | Increasing |
| Website clicks | How many users clicked through to the website from GBP | Increasing |
| Call clicks | How many users clicked the phone number on the profile | Increasing |
| Direction requests | How many users requested directions | Increasing |
| Photo views | How many times photos were viewed | Increasing |

### Step 3 — Log Monthly GBP Metrics

Create a simple monthly log (spreadsheet or notes file):

| Month | Searches | Website Clicks | Call Clicks | Direction Requests | New Reviews | Avg Rating |
|---|---|---|---|---|---|---|
| Month 1 | | | | | | |
| Month 2 | | | | | | |
| Month 3 | | | | | | |

**Review goal:** 5–10 new reviews per month starting in Month 2.

---

## Part B: Google Search Console

### Step 4 — Verify Search Console Setup

1. Go to [search.google.com/search-console](https://search.google.com/search-console).
2. Confirm the Dana Dean Roofing domain property is verified and receiving data.
3. If not set up: add the domain property and verify via DNS TXT record or HTML tag. The business's web developer or hosting provider can assist.

### Step 5 — Track These Search Console Metrics Monthly

Navigate to **Performance → Search results**. Set date range to last 28 days.

| Report | What to Look For |
|---|---|
| **Top queries** | Which search terms are driving impressions and clicks. Are high-intent terms (roof replacement Raleigh, roof repair Raleigh) gaining or losing position? |
| **Top pages** | Which pages are receiving the most clicks. Are money pages and city pages performing? |
| **Impressions with low CTR** | Pages with high impressions but low click-through rate. These have a title tag or meta description problem — rewrite to improve CTR. |
| **Pages with zero impressions** | New city pages or posts that haven't been indexed yet. Submit via URL Inspection. |

### Step 6 — Monthly Search Console Review Checklist

- [ ] Review top 20 queries by impressions — are target keywords present?
- [ ] Review top 10 pages by clicks — are money pages and city pages in the list?
- [ ] Identify any page with >500 impressions but <2% CTR — rewrite the title tag and meta description
- [ ] Check Coverage → Pages → Errors for any newly broken pages
- [ ] Confirm new city pages and blog posts are indexed (URL Inspection)
- [ ] Check for any manual actions (Manual Actions tab) — should be empty

### Step 7 — Keyword Position Tracking (Optional but Recommended)

Search Console does not show exact position cleanly. For position tracking, set up a free or low-cost rank tracker:

- **Free option:** Search Console's "Average Position" column (rough, but directional)
- **Paid option:** SERanking, Bright Local, or LocalFalcon (best for local grid ranking)

**Priority keywords to track:**
```
roof replacement Raleigh NC
roof repair Raleigh NC
roofing contractor Raleigh NC
roof inspection Raleigh NC
storm damage roof repair Raleigh
roof repair [each first-wave city]
roofing contractor [each first-wave city]
```

---

## Part C: GA4 (Google Analytics 4)

### Step 8 — Verify GA4 Is Installed and Tracking

1. Go to [analytics.google.com](https://analytics.google.com).
2. Confirm the Dana Dean Roofing property exists and data is flowing.
3. If GA4 is not installed: generate a GA4 tracking ID and add the code to the website `<head>` tag.
4. In GA4 → Admin → Data Streams → confirm the web stream is active and sending hits.

### Step 9 — Configure Key Events (Conversions)

In GA4, mark the following as conversion events:

| Event Name | What It Tracks |
|---|---|
| `page_view` on `/thank-you/` (or equivalent confirmation page) | Form submission — lead generated |
| `click` on phone number links | Click-to-call on mobile |
| `click` on GBP-sourced UTM links | Traffic arriving from GBP profile |

**To tag GBP website link with UTM parameters:**
In GBP → Edit profile → Website URL, change the URL to:
```
https://www.yourdomain.com/?utm_source=google&utm_medium=local&utm_campaign=gbp
```
This lets GA4 segment GBP traffic from other organic traffic.

### Step 10 — Monthly GA4 Review

| Metric | Where to Find | What to Look For |
|---|---|---|
| Sessions by source | Reports → Acquisition → Traffic acquisition | Is organic search growing? Is GBP driving traffic? |
| Sessions by landing page | Reports → Engagement → Landing page | Are money pages and city pages getting traffic? |
| Engagement rate | Reports → Engagement | Is the rate above 50%? Low engagement = users not finding what they need |
| Conversions by page | Reports → Engagement → Conversions | Which pages are generating leads? |
| Mobile vs. desktop split | Reports → User → Tech details | Roofing sites typically see 60–70% mobile — confirm mobile UX is solid |

---

## Part D: Call Tracking

### Step 11 — Set Up Dedicated Call Tracking

**Why:** GBP call history was discontinued in 2024. Without call tracking, you have no way to attribute inbound calls to specific sources (GBP, organic search, a specific city page, a paid ad).

**Recommended platforms:**
- **CallRail** (paid, ~$45/month) — best for multi-source attribution
- **WhatConverts** (paid) — good for agencies managing multiple clients
- **Free option:** Use a Google Voice number on the website and a different number on GBP, then compare call volumes manually

**Implementation:**
1. Create a tracking phone number for the website (different from the main business number).
2. Use the tracking number in the website header, footer, and on all service/city pages.
3. Keep the main business number in GBP (do not use a tracking number in GBP — it must be the real business number for NAP consistency).
4. In CallRail: create a source for "Website — Organic" and a source for "GBP."
5. Tag GBP calls by comparing the GBP call click data with CallRail's organic source data.

### Step 12 — Monthly Call Tracking Review

| Metric | What to Track |
|---|---|
| Total inbound calls from website | Month-over-month trend |
| Calls by landing page | Which city or service pages generate the most calls? |
| Calls by source | Organic, GBP, direct — how is the mix shifting? |
| Call quality (if recording enabled) | Are leads asking about the right services? Are they in the right service area? |

---

## Part E: Review Tracking

### Step 13 — Monthly Review Audit

1. Log into GBP → Reviews.
2. Count total reviews and record the current average rating.
3. Note any new reviews in the month that mention specific cities or services — these indicate which geographic areas and services are generating the most satisfied customers.
4. Respond to any unresponded reviews (target: respond within 3–5 days of posting).

---

## Monthly Reporting Template

Use this template to compile a monthly report. Share with the business owner.

```
Dana Dean Roofing — Monthly SEO Report
Month: [Month, Year]

GBP Performance (vs. prior month):
- Profile searches: [X] ([+/-]% vs last month)
- Website clicks from GBP: [X] ([+/-]%)
- Call clicks: [X] ([+/-]%)
- Direction requests: [X] ([+/-]%)
- New reviews: [X] | Average rating: [X.X]

Search Console:
- Top query by impressions: [query]
- Top page by clicks: [URL]
- Pages with indexing errors: [count]
- Action items this month: [list]

GA4:
- Total organic sessions: [X]
- Top landing page by sessions: [URL]
- Conversion events (form + calls): [X]

Call Tracking:
- Total website calls: [X]
- Top source: [organic/GBP/direct]
- Top call-generating page: [URL]

Actions Completed This Month:
- [list of completed tasks]

Actions Planned Next Month:
- [list of planned tasks]
```

---

## Done When

- [ ] GBP Performance dashboard accessed; baseline metrics recorded for Month 1
- [ ] Search Console verified and receiving data
- [ ] GA4 installed and tracking; conversion events configured
- [ ] UTM parameter added to GBP website link
- [ ] Call tracking number set up and installed on website
- [ ] Monthly reporting template populated for first month
- [ ] Review count and average rating logged as Month 1 baseline
- [ ] Monthly review cadence scheduled (30 min on the same day each month)

---

## Notes and Decision Points

- **Baseline first.** Record Month 1 numbers before any optimization work shows results. Without a baseline, you cannot measure improvement.
- **Do not obsess over rankings.** Position tracking is useful directionally, but local search positions vary by the user's location, device, and personalization. GBP performance metrics, Search Console clicks, and actual lead volume are more reliable signals.
- **Attribution is imperfect.** Some leads will call from GBP without ever visiting the website. Some will visit the website multiple times before calling. The combined picture across all four data sources is more accurate than any single source.
- **Review anomalies:** If monthly reviews suddenly drop to zero, check whether Google is filtering reviews (common after a spam flag on the account). Log into GBP and look for any policy notices.
