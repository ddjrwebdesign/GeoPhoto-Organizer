---
name: roofing-claim-scope-review
description: Analyze an insurance carrier's roofing claim estimate (Xactimate or similar) to flag missing or under-scoped line items, check the scope against building code requirements and manufacturer installation/warranty specifications, and draft a supplement request. Use when a roofing contractor or estimator uploads or pastes a carrier estimate, mentions "supplement," "missing scope," "code items," "manufacturer specs," "adjuster estimate," "Xactimate," or asks whether a claim covers everything needed to rebuild the roof to code.
---

# Roofing Claim Scope Review

Helps a roofing contractor catch what an insurance carrier's roofing (RFG) estimate left out, tie each gap to a concrete reason (code requirement, manufacturer installation/warranty requirement, or standard trade practice), and produce a supplement package the contractor can send to the adjuster. Built for the rebuild/reconstruction phase — after the claim is approved and the contractor is scoping the actual work order, not for first-notice-of-loss triage.

**This skill supports the contractor's own scoping judgment. It does not replace it, and it is not legal, engineering, or insurance-coverage advice.** Every citation this skill produces must be verified against the current locally adopted code edition/amendments and the current published installation instructions for the actual product being installed before it goes to an adjuster. Say so in the output every time.

## Inputs to collect before starting

Ask for whatever of this is missing — don't guess silently:

1. **The carrier's estimate** — line items, quantities, and categories (paste text, or a description of a PDF/Xactimate export). RFG (roofing) category items matter most, but check DMO (demo), related flashing/sheet-metal, and gutter lines too if the estimate touches them.
2. **Property/job facts** — jurisdiction (city/county/state — default to Wake County / Raleigh, NC for this business unless told otherwise), roof pitch, number of stories, number of existing layers, roof age, decking type, and the damage type (wind, hail, other).
3. **Manufacturer/product line** — the shingle (or other roofing) manufacturer and product being installed, if selected. If not yet selected, note the review as manufacturer-agnostic and flag which findings are manufacturer-specific once a product is chosen.
4. **Supporting documentation available** — CompanyCam/photo report, an aerial measurement report (EagleView/Hover), or a field inspection note. Reference these in the output; don't fabricate measurements or photo evidence that wasn't provided.

## Workflow

1. **Extract the estimate's current scope.** List every roofing-related line item the carrier already included, in your own words, with quantities where given.
2. **Check against `references/scope-checklist.md`.** Go category by category. For each checklist item not already covered by the carrier's scope (or covered at an insufficient quantity), flag it.
3. **Check against `references/code-compliance.md`.** For flagged items and for anything in the existing scope that looks code-deficient (e.g., decking replacement quantity, drip edge, ice barrier, ventilation), cite the relevant code baseline and note it must be confirmed against the currently adopted edition/amendments for the job's jurisdiction.
4. **Check against `references/manufacturer-specs.md`.** If a manufacturer/product is known, cite the specific installation/warranty requirement. If unknown, note which flagged items are manufacturer-dependent and what to confirm once the product is picked.
5. **Compile findings** into a single table (see Output format). Every row needs: item, why it's missing/deficient, basis (Code / Manufacturer / Trade practice), specific citation or spec reference, and suggested quantity/measurement approach.
6. **Draft the supplement letter** using `references/supplement-letter-template.md`, populated with the findings table, unless the user only asked for the flagged-items list.
7. **Close with the verification disclaimer** (see below) — always, not just when something looks uncertain.

## Output format

Produce two things unless the user asks for only one:

**A. Missing/Deficient Scope Table**

| Item | Carrier Scope Status | Basis | Citation / Spec | Why It's Needed | Suggested Qty/Method |
|---|---|---|---|---|---|

- "Carrier Scope Status" is one of: *Missing entirely*, *Present but insufficient quantity*, *Present but wrong spec/material*.
- "Basis" is one of: *Code-required*, *Manufacturer-required (warranty)*, *Standard trade practice*.
- Order the table code-required items first, then manufacturer-required, then trade-practice — that's the order an adjuster will find most persuasive.

**B. Supplement Letter Draft**

Formatted per `references/supplement-letter-template.md`, addressed to the adjuster, referencing the claim number and property address as given, with each requested item tied to its citation from the table above.

## Verification disclaimer (always include)

End every review with a short note, substantially:

> Code citations reference common IRC-based roofing provisions as a working baseline. Confirm the actual edition and any local amendments adopted by the AHJ for this jurisdiction before submitting. Manufacturer citations reference general, commonly published installation/warranty requirements for the named product line — confirm against the current installation manual for the exact product before submitting. This document supports the contractor's scoping decision; it is not legal, engineering, or insurance-coverage advice.

## Guardrails

- Don't invent measurements, photo evidence, or damage findings that weren't provided — ask for them or mark the item as "requires field verification."
- Don't state a code section or manufacturer requirement as settled fact without the verification caveat — code editions and product specs change and vary by jurisdiction/product line.
- Keep the tone factual and evidence-based in the supplement letter — no adversarial language toward the adjuster or carrier. The goal is a complete, defensible scope, not a dispute.
- If the estimate provided is for a trade this skill doesn't cover well (e.g., pure interior water-damage mitigation with no roofing component), say so rather than forcing roofing findings onto it.
