# Task 10: Insurance Claim Scope Review — Missing Scope, Code & Manufacturer Compliance

**Workstream:** Rebuild/Reconstruction Support (Insurance Claims)
**Phase:** Ongoing, per approved claim
**Estimated time:** 20–40 minutes per claim review
**Prerequisites:** None — independent of the local SEO workstreams (Tasks 01–09).

---

## Context

Once an insurance carrier approves a roofing claim, the carrier's own estimate (typically an Xactimate export) becomes the starting scope of work. Carrier estimates routinely omit or under-quantify items that are actually required — by building code, by the shingle manufacturer's installation instructions (which drive warranty validity), or by standard trade practice. Catching these gaps before work starts, and documenting *why* each one belongs in the scope, is how a contractor gets a fair supplement approved instead of eating the cost or cutting a corner that voids a warranty.

This task uses the `roofing-claim-scope-review` Claude Code skill (`.claude/skills/roofing-claim-scope-review/`) to run that review consistently for every claim that reaches the rebuild phase.

---

## Access / Inputs Required

- The carrier's estimate for the job (text, pasted line items, or a description of the PDF/Xactimate export)
- Property/job facts: jurisdiction, roof pitch, story count, layer count, roof age, decking type, damage type
- The manufacturer/product line selected for the rebuild (if already chosen)
- Any supporting documentation on hand: CompanyCam photo report, aerial measurement report (EagleView/Hover), field inspection notes

---

## Steps

1. **Open a Claude Code session in this repo.** The `roofing-claim-scope-review` skill loads automatically from `.claude/skills/`.
2. **Provide the inputs above.** Paste the carrier's line items and answer the job-facts questions the skill asks for. Don't guess at facts you don't have — let the skill ask.
3. **Review the output:**
   - A findings table of missing/under-scoped items, each tagged Code-required, Manufacturer-required, or Standard trade practice, with a citation.
   - A drafted supplement letter addressed to the adjuster.
4. **Verify every citation** against the currently adopted NC Residential Code (and any Wake County / local amendments) and the current installation manual for the actual product selected. The skill flags this requirement in its output — do not skip it.
5. **Finalize and send** the supplement through the normal claim workflow, attaching the photo/measurement documentation referenced in the letter.
6. **File the completed review** (findings table + final letter) in the job's CompanyCam/CRM record, alongside the field documentation from Task 08.

---

## Done When

- [ ] Skill reviewed against the carrier's estimate for the job
- [ ] Findings table produced and every citation verified against current code/manufacturer sources
- [ ] Supplement letter finalized and submitted to the adjuster
- [ ] Review and letter filed in the job record

---

## Notes and Decision Points

- **This is a scoping aid, not legal or engineering advice.** The skill's own output says so — don't strip that caveat out of anything sent externally.
- **Manufacturer-specific citations depend on the product being selected.** If the product isn't chosen yet, re-run the manufacturer cross-check once it is, before finalizing the supplement.
- **Decking quantity is usually the biggest dollar item and the hardest to finalize up front** — carrier estimates often use a flat placeholder percentage. Note in the letter that final decking quantity is confirmed at tear-off, and follow up with a second supplement if the exposed condition differs from the placeholder.
- **Keep the tone of every supplement factual, not adversarial.** The goal is a complete, defensible scope the adjuster can approve, not a dispute.
