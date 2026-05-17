# Task 08: CompanyCam + DataPins — Job Documentation Workflow

**Workstream:** Field Operations / Local SEO Integration
**Phase:** 2–3 (Set up in Month 1; run continuously from Month 2)
**Estimated time:** 3–4 hours to configure; ~15 min per job ongoing
**Prerequisites:** Tasks 01, 02, and 04 should be complete or in progress.

---

## Context

The single most durable source of local SEO advantage for a roofing company is a steady, verifiable stream of real job proof. CompanyCam provides the field documentation infrastructure. DataPins operationalizes that proof into geo-tagged, schema-adjacent content that flows to city/service pages. Together, they close the loop between field work and digital visibility.

The goal of this task is not to set up a "trick" — it is to build an operations standard so that every completed job automatically and correctly feeds:
1. Real photos to GBP (Task 02)
2. Real project content to city/service pages (Task 05, 07)
3. A review request to the homeowner (Task 02)
4. A DataPin on the correct city/service page (if DataPins is active)

The full strategy is in `../Dana_Dean_Roofing_Strategy.md`.

---

## Access Required

- CompanyCam account login (or setup if not yet active)
- DataPins account login (or setup if not yet active)
- GBP login (Task 01)
- CMS login (for publishing DataPins content to city/service pages)

---

## Part A: CompanyCam Setup

### Step 1 — Configure Project Templates

In CompanyCam, create a standardized project template that every job must complete. This ensures consistent documentation across all crew members.

**Required project template fields:**

| Field | Format | Example |
|---|---|---|
| City | Text | `Cary` |
| Neighborhood / Subdivision | Text | `Preston` |
| Service Type | Dropdown | `Roof Replacement`, `Roof Repair`, `Inspection`, `Gutters`, `Ventilation`, `Commercial` |
| Roof Material | Dropdown | `Architectural shingles`, `3-tab`, `TPO`, `Metal`, `EPDM` |
| Problem Type | Text | `Storm damage — hail`, `Age-related wear`, `Leak at flashing`, `Missing shingles` |
| Job Outcome | Text | `Full replacement`, `Leak repair`, `Insurance claim approved`, `Inspection — no action needed` |
| Homeowner Summary | Text (short) | `Replaced storm-damaged roof in 1.5 days. New 30-year architectural shingles. Warranty issued.` |
| Before Photos | Photo | Minimum 2 |
| During Photos | Photo | Minimum 1 |
| After Photos | Photo | Minimum 2 |

### Step 2 — Photo Standards

Establish a minimum photo standard for every job:

| Photo Type | Minimum Count | Notes |
|---|---|---|
| Before — wide | 1 | Full roof visible from street or aerial |
| Before — detail | 1 | Close-up of the specific damage or problem area |
| During | 1 | Crew working, materials staged, or mid-installation |
| After — wide | 1 | Full completed roof from street or aerial |
| After — detail | 1 | Close-up of completed flashing, ridge, or repair area |

**Photo naming standard:** CompanyCam auto-tags with GPS and timestamp. When exporting or downloading for website use, rename files before uploading:
`[service]-[city]-nc-[descriptor].jpg`
Example: `roof-replacement-cary-nc-after.jpg`

### Step 3 — Create Photo Albums per Job

In CompanyCam, organize each job into a named album:
`[City] — [Service Type] — [Month/Year]`
Example: `Wake Forest — Roof Replacement — April 2026`

This makes it easy to pull photos later for:
- GBP photo uploads (Task 02)
- Website city page photos (Task 05)
- Blog project writeup photos (Task 07)
- DataPin photo sets (Part B below)

### Step 4 — Generate CompanyCam Project Report (For Insurance Jobs)

For any job involving an insurance claim:
1. Use CompanyCam's report builder to generate a photo report.
2. Include: before photos, damage detail photos, measurements (if captured), after photos.
3. Export as PDF.
4. Provide the report to the homeowner and/or the insurance adjuster.
5. Keep a copy in the job file.

---

## Part B: DataPins Setup and Workflow

### Step 5 — Configure DataPins Account

1. Log into DataPins (or set up an account at datapins.com).
2. Connect DataPins to the website domain.
3. Configure the pin map widget if DataPins supports an embeddable job map for the website.
4. Connect DataPins to the correct city/service pages where pins should appear.

### Step 6 — Understand How DataPins Works

DataPins creates geo-tagged "job pins" — a combination of:
- GPS coordinates (from the job location)
- Job photos
- A short job description
- A publication block that can appear on the relevant city or service page

When a pin is published to a city page (e.g., the Cary page), it adds a geo-tagged proof item to that page's content. This contributes to the page's local relevance and freshness signals without creating duplicate content — because each pin is tied to a unique job at a unique address.

**What DataPins does not do:** It does not guarantee rankings, does not override thin content, and does not substitute for the full city page structure built in Task 05. It supplements real pages with real proof.

### Step 7 — DataPins Job Entry Workflow

After every completed job, complete this sequence:

1. **In CompanyCam:** Confirm the project is complete with required photos and fields.
2. **In DataPins:** Create a new pin.
   - Enter the job address (GPS coordinates auto-populate from address).
   - Select the city (for routing the pin to the correct city page).
   - Select the service type (for routing to the correct service page).
   - Upload 2–3 best photos from the CompanyCam album.
   - Write the pin description (2–3 sentences, plain language — see template below).
   - Publish.

**DataPins description template:**
```
We completed a [service type] for a homeowner in [neighborhood], [City], NC.
[One sentence describing the problem]. [One sentence describing the solution and outcome].
```

Example:
```
We completed a roof replacement for a homeowner in the Preston neighborhood of Cary, NC.
Storm damage from a recent hail event had compromised the entire shingle layer.
We installed a new 30-year architectural shingle system using hand-nailed techniques, 
backed by our 10-year transferable warranty.
```

### Step 8 — DataPins Publication Routing

Configure DataPins to route pins to pages correctly:

| Job City | Pins Published To |
|---|---|
| Raleigh | Raleigh service pages (Replacement, Repair, Inspection) |
| Cary | Cary city page |
| Apex | Apex city page |
| Wake Forest | Wake Forest city page |
| Clayton | Clayton city page |
| All other service-area cities | Closest matching city page, or Raleigh page until a city page exists |

**Rule:** Do not publish a DataPin to a city page that does not yet exist. If the city page is not built yet, route the pin to the Raleigh page or hold it until the city page is live.

---

## Part C: Integrated Review Request Timing

### Step 9 — Tie Review Requests to Job Completion

The best time to request a review is 24–48 hours after job completion — when the homeowner has seen the finished work but the experience is still fresh.

**Trigger the review request from the CompanyCam job completion event:**

1. When the crew marks a CompanyCam project as complete, the office receives a notification.
2. The office (or an automated system, if available) sends the review request text/email within 24 hours.
3. Use the template from Task 02.

If using a CRM (e.g., JobNimbus, AccuLynx, or Jobber): connect the review request trigger to the "job closed" status rather than managing it manually.

---

## Part D: Photo Distribution to GBP and Website

### Step 10 — Weekly Photo Distribution Routine

Every week, spend 15–20 minutes distributing job photos from CompanyCam to the right channels:

| Channel | Frequency | Source | Notes |
|---|---|---|---|
| GBP Photos | Weekly, 4–8 photos | CompanyCam completed jobs | Use the best after photos + 1 during shot |
| City Page Photos | As city pages are built | CompanyCam, sorted by city | Only photos from that city or within 5 miles |
| Blog Post Photos | Per writeup (see Task 07) | CompanyCam, sorted by job | Pull 4–6 photos per writeup |
| GBP Post Photo | Weekly (1 post per week) | CompanyCam, best after photo | Pair with the weekly GBP post from Task 02 |

---

## Done When

- [ ] CompanyCam project template created with all required fields
- [ ] Photo naming and album organization standard documented and communicated to crew
- [ ] DataPins account connected to the website
- [ ] DataPins pin routing configured by city and service type
- [ ] First 5 pins published (from recent completed jobs)
- [ ] Review request workflow tied to CompanyCam job completion event
- [ ] Weekly photo distribution routine documented and assigned to a team member
- [ ] First GBP photo batch sourced from CompanyCam jobs

---

## Notes and Decision Points

- **Crew adoption is the bottleneck.** The documentation workflow only works if field crew consistently completes the CompanyCam template for every job. Make it non-negotiable, not optional. Consider a simple checklist on the job sheet.
- **DataPins is an enhancement, not a foundation.** City pages must be built correctly (Task 05) before DataPins adds meaningful value to them. Don't rely on DataPins to substitute for proper city page content.
- **Photo quality matters.** Blurry, dark, or poorly framed photos hurt more than they help. One clear, well-lit after photo is worth more than six bad ones.
- **GPS accuracy:** DataPins uses job address GPS. Make sure the address entered in CompanyCam is the actual job address — not the office address.
- **Privacy:** Do not publish photos that clearly show a homeowner's face, vehicle license plate, or personally identifying details. Job photos should focus on the roof, not the property owner.
