# Dana Dean Roofing — Agent Task Index

Each file in this folder is a self-contained Claude Code agent prompt.
Pick up any file cold, read the **Context** and **Prerequisites**, and execute the steps.

## Reference Document
Full strategy: `../Dana_Dean_Roofing_Strategy.md`

---

## Workstream Map

| # | File | Workstream | Phase | Depends On |
|---|---|---|---|---|
| 1 | `01_gbp_setup.md` | GBP Configuration & Cleanup | 1 | — |
| 2 | `02_gbp_operations.md` | GBP Photos, Posts & Reviews | 1–3 | 01 |
| 3 | `03_website_cleanup.md` | Website Cleanup | 1 | — |
| 4 | `04_website_money_pages.md` | Raleigh Money Pages | 2 | 03 |
| 5 | `05_city_pages.md` | First-Wave City Pages | 2–3 | 04 |
| 6 | `06_technical_seo.md` | Technical SEO | 1–2 | 03 |
| 7 | `07_content_blog.md` | Blog & Project Content | 2–3 | 04 |
| 8 | `08_companycam_datapins.md` | CompanyCam + DataPins Workflow | 2–3 | 02, 05 |
| 9 | `09_measurement.md` | Measurement & Reporting | 1–3 | 01, 03 |
| 10 | `10_insurance_claim_scope_review.md` | Insurance Claim Scope Review (Rebuild Phase) | Ongoing | — |

---

## Execution Order

### Week 1–2 (Run in parallel where possible)
- `01_gbp_setup.md` — Start here. No code dependencies.
- `03_website_cleanup.md` — Start here. Code/CMS work.
- `06_technical_seo.md` (Steps 1–5 only) — Audit-only steps, no dependencies.

### Weeks 3–6
- `02_gbp_operations.md` — Requires 01 complete.
- `04_website_money_pages.md` — Requires 03 complete.
- `06_technical_seo.md` (Steps 6–11) — Requires 03 complete.
- `09_measurement.md` — Set up tracking infrastructure.

### Months 2–3
- `05_city_pages.md` — Requires 04 complete.
- `07_content_blog.md` — Requires 04 complete.
- `08_companycam_datapins.md` — Requires 02 and 05 in progress.

### Ongoing / As-Needed
- `10_insurance_claim_scope_review.md` — Run per approved claim, independent of the SEO timeline above.

---

## How to Use These Files

1. Open the relevant `.md` file in a new Claude Code session.
2. Paste the file contents as your opening prompt, or reference it with: `Read agent-tasks/01_gbp_setup.md and execute the steps.`
3. The agent will follow the numbered steps, check off the done-when list, and flag any decision points requiring human approval.
4. Mark tasks complete in this index as you go.

---

## Status Tracker

| Task | Status | Completed By | Date |
|---|---|---|---|
| 01 GBP Setup | Not started | | |
| 02 GBP Operations | Not started | | |
| 03 Website Cleanup | Not started | | |
| 04 Money Pages | Not started | | |
| 05 City Pages | Not started | | |
| 06 Technical SEO | Not started | | |
| 07 Content/Blog | Not started | | |
| 08 CompanyCam/DataPins | Not started | | |
| 09 Measurement | Not started | | |
| 10 Insurance Claim Scope Review | Available (skill built) | | |
