# Task 03: Website Cleanup — Remove Placeholder Pages & Fix Hours

**Workstream:** Website
**Phase:** 1 (Complete in Week 1 — highest urgency)
**Estimated time:** 2–4 hours
**Prerequisites:** None — can run in parallel with Task 01.

---

## Context

Google Search currently indexes at least two problematic pages on the Dana Dean Roofing website:

1. A blog post titled **"Blog Post Title"** containing lorem ipsum placeholder text.
2. A generic **"Our Services"** template page with placeholder copy and FAQ text.

These pages are actively damaging the site's credibility signals. Google's Search guidelines require content to be helpful, reliable, and people-first. Placeholder pages are the opposite. Even though they are likely development leftovers rather than intentional spam, they appear in public search results and must be eliminated before any content expansion work begins.

A third problem is **hours inconsistency**: the website footer shows 24-hour operation across all pages, but GBP-surfaced snippets show different hours patterns. This must be resolved so the website hours exactly match the GBP hours set in Task 01.

The full strategy context is in `../Dana_Dean_Roofing_Strategy.md`.

---

## Access Required

- CMS login (WordPress, Webflow, or whatever the site is built on)
- Google Search Console access for the Dana Dean Roofing domain
- FTP or hosting file access (as a fallback if CMS access is limited)

---

## Steps

### 1. Identify All Thin or Placeholder Pages

1. Log into Google Search Console → **Pages** (formerly Coverage) → **Valid** tab.
2. Export the list of indexed pages.
3. Manually review pages with the following warning signs:
   - Very short page titles (e.g., "Blog Post Title", "Our Services", "Page 1")
   - URLs that look like templates (e.g., `/blog/post-title/`, `/services/our-services/`)
   - Any page with under 300 words of real, unique content
4. Flag each problematic page in one of three buckets:
   - **Remove** — no useful content, no inbound links
   - **Redirect** — page has traffic or links; 301 to the most relevant real page
   - **Rewrite** — page has a good URL slug but needs a complete content rewrite

### 2. Remove or Redirect the Placeholder Blog Post

1. In the CMS, locate the blog post titled "Blog Post Title" (or similar lorem ipsum post).
2. Check if it has any inbound links (in Search Console → **Links → Top linked pages**).
   - If **no inbound links** → Delete the post entirely. Set up a 301 redirect from the old URL to the blog index page (e.g., `/blog/`).
   - If **inbound links exist** → Do not delete; rewrite the post with real content (see Task 07), or 301 redirect to the most relevant real page.
3. After deletion or redirect, verify the old URL returns a 301 or 404 — not a 200 with blank/placeholder content.
4. Submit the old URL to Search Console **URL Inspection → Request Indexing** to trigger recrawl.

### 3. Remove or Rewrite the Placeholder "Our Services" Page

1. In the CMS, locate the generic "Our Services" template page.
2. Check its URL and inbound links in Search Console.
3. If the URL is worth keeping (e.g., `/services/`):
   - Rewrite the page entirely with real service descriptions before it is crawled again.
   - Minimum content: 400+ words, real descriptions of each service offered, one clear CTA, and links to individual service pages.
4. If the URL is a throwaway template slug:
   - Delete and 301 redirect to the homepage or to the most relevant service landing page.
5. After changes, submit the URL in Search Console for recrawl.

### 4. Audit All Other Pages for Thin Content

1. Using the list from Step 1, review every flagged page.
2. For each page under 300 words of unique content, decide:
   - Merge it into a related page (consolidation is better than deletion when content is relevant but sparse)
   - Expand it with real content
   - Delete and redirect if it serves no purpose
3. Document your decisions in a simple spreadsheet or note:

| Page URL | Word Count | Action | Redirect Target | Done |
|---|---|---|---|---|
| /blog/post-title/ | ~50 | Delete + 301 | /blog/ | |
| /services/our-services/ | ~200 | Rewrite | N/A | |

### 5. Standardize Hours Across the Entire Website

1. Locate where business hours are set in the website template (usually in the footer, header, or a site-wide contact widget).
2. Confirm what hours are accurate for the business. Use the hours confirmed in Task 01 (GBP setup) as the single source of truth.
3. Update hours in every location on the site where they appear:
   - Footer (all pages)
   - Contact page
   - Homepage (if hours appear in a hero or info bar)
   - Any service page that includes hours info
4. If the site is built on WordPress: check both the page content and any widgets or theme settings.
5. If hours are hard-coded in a template file, update the template file directly.
6. Verify by loading 3–4 different pages and confirming the footer shows the correct, consistent hours.

### 6. Check for Additional Template Remnants

Search the CMS or codebase for the following strings that indicate leftover template content:

```
lorem ipsum
[Your Company Name]
[City]
[Phone Number]
Your tagline here
Add your text here
Sample Page
Hello World
```

For any page or section containing these strings:
- If the page is live and indexed: remove or replace content immediately, then request recrawl.
- If the page is a draft: delete it or ensure it has a `noindex` tag.

### 7. Verify Robots.txt and Noindex Tags

1. Visit `yourdomain.com/robots.txt` and review what is blocked.
2. Ensure the following are **not** blocked: homepage, all service pages, all city pages, all blog posts with real content.
3. Ensure the following **are** blocked or noindexed: `/wp-admin/`, `/wp-includes/`, any staging or draft directories.
4. In Search Console → **Pages** → **Not indexed** tab, review the reason for each excluded page. Confirm no real content pages are accidentally noindexed.

### 8. Fix Any Broken Internal Links

1. Use a free crawler (Screaming Frog free tier, or the Search Console Coverage report) to identify any 404 internal links.
2. For each broken link:
   - If the destination page was deleted: update the link to point to the correct live page.
   - If the link is leftover from a template: remove it.

---

## Done When

- [ ] Placeholder blog post removed or 301-redirected; old URL recrawl requested in Search Console
- [ ] Placeholder "Our Services" page removed, redirected, or fully rewritten
- [ ] All indexed pages audited; thin/template pages flagged with action decisions
- [ ] Business hours standardized across all pages (footer, contact, homepage)
- [ ] Hours on website exactly match hours in GBP (confirmed in Task 01)
- [ ] No lorem ipsum or template placeholder strings remaining on any indexed page
- [ ] Robots.txt verified — no real content pages blocked
- [ ] Broken internal links resolved

---

## Notes and Decision Points

- **Priority order:** Steps 2 and 3 (remove placeholder pages) are the highest-urgency actions. Steps 5–8 can follow within the same week.
- **Do not rush rewrites:** If the "Our Services" page needs a full rewrite but there is not time this week, it is better to temporarily noindex it (`<meta name="robots" content="noindex">`) and rewrite it properly than to leave placeholder content indexed.
- **CMS access:** If you do not have direct CMS access, the business owner or web developer must be briefed on what to change. Provide them the list from Step 1 and the specific URLs to fix.
- **Search Console recrawl:** Recrawl requests can take 1–14 days to reflect in the index. Submit them immediately after making changes, but do not expect instant results.
