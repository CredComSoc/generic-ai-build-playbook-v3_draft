# Requirements Brief: Invoice Generation Behaviours

**Brief reference:** RB-001
**Date:** 13 April 2026
**Issued to:** Requirements Coaching Agent
**Status:** Open

---

## Abstract

This brief commissions the requirements specification for the core invoice generation behaviours of the Test Data Generation service. It covers the structural and generative rules that govern how individual invoices are constructed: field formats and validity, monetary value constraints, entity name generation, invoice number uniqueness, and the transactional connectivity requirement. Status fields (`issuance_status`, `payment_status`, `voided_status`) are explicitly out of scope for this brief and are covered in RB-002. This brief should result in a set of Gherkin feature scenarios, at least one ADR (covering the entity name generation approach), and the relevant data dictionary entries. All decisions referenced in this brief have been confirmed by the human team (Dil and Tom) on 13 April 2026.

---

## RACI Matrix

| Role | Party |
| :--- | :--- |
| **Responsible** | Requirements Coaching Agent |
| **Accountable** | Dil, Tom |
| **Consulted** | Project Coach (Manus) |
| **Informed** | Mohammed, Paul, Yani |

---

## Scope of This Group

This brief covers the behaviours governing how the service generates individual invoices and the dataset as a whole, specifically:

- The eight-field invoice structure and field-level validity rules
- Monetary value generation (`total_amount`, `amount_due`) and configurable bounds
- Entity name generation (`creditor_name`, `debtor_name`) — plausible-sounding synthetic names, not random strings
- The creditor pool: configurable number of distinct creditor names, distributed across invoices
- Invoice number uniqueness per creditor
- The transactional connectivity requirement: at least 40% of `debtor_name` values in a generated dataset must correspond to a `creditor_name` value present in the same dataset
- CSV output format
- Configurable invoice count

**Explicitly out of scope for this brief:**
- Status fields (`issuance_status`, `payment_status`, `voided_status`) — covered in RB-002
- Could Have items (configurable `payment_status` distribution, JSON output, deliberate duplicate invoice numbers)
- Won't Have items (geographic data, `due_date`, `debtor_contact_name`, statistical realism, external integrations)

---

## Dependency Context

The following documents must be read before the requirements session begins:

- `planning/01_working_brief.md` — project scope and confirmed technical decisions
- `planning/02_domain_glossary.md` — authoritative definitions for all terms; note in particular: (a) "Entity" supersedes "Business" — the term "Business" MUST NOT appear in any artefact; (b) `invoice_number` is defined as a unique identifier for the invoice
- `planning/03_scope_document.md` — the full MoSCoW scope; Must Have items 1–11 are the authoritative source for this brief
- `log/handoff_session_1_2026-04-13.md` — records the three decisions made in Session 1 that are directly relevant to this brief

No ADRs exist yet. The requirements session will need to produce at least one ADR covering the entity name generation approach (see Question 3 below).

---

## Questions to Answer

1. **Field formats:** For each of the eight invoice fields, what is the precise data type and format? The domain glossary gives descriptions but does not specify types. In particular: are `total_amount` and `amount_due` integers (in pence/cents) or floating-point values (in pounds/dollars)? The Scope Document (Must Have 10) states "integers for monetary values" — confirm this is the intended format and specify the unit (e.g., pence).

2. **Monetary value constraints:** The service must support configurable min/max bounds on `total_amount` (Must Have 5). What are the default bounds if the user does not specify them? What is the rule for generating `amount_due` relative to `total_amount` — is it a random value between 0 and `total_amount`, or is there a more specific distribution?

3. **Entity name generation:** Must Have 6 requires plausible-sounding synthetic entity names. What approach should be used — e.g., a wordlist-based generator, a pattern-based generator (e.g., "[Adjective] [Noun] Ltd"), or an LLM-generated name list embedded at build time? This decision must be captured as an ADR. The approach must be deterministic enough to be testable.

4. **Creditor pool and distribution:** Must Have 4 requires a configurable number of distinct creditor names, with invoices distributed across the pool. How should invoices be distributed across creditors — uniformly, or with some other distribution? What is the default creditor pool size if the user does not specify one?

5. **Transactional connectivity:** Must Have 7 requires at least 40% of `debtor_name` values to correspond to a `creditor_name` in the same dataset. The 40% figure is a **minimum floor**, not a target — the Gherkin scenario must express this as a lower-bound check (`>=` 40%), not an exact-match check. How should the remaining `debtor_name` values (up to 60%) be generated — from the same entity name generator used for creditors, or by a different method?

---

## Expected Outputs

- **Gherkin feature file** (or feature section): scenarios covering all Must Have items in scope for this brief — field validity, monetary constraints, entity name generation, creditor pool, invoice number uniqueness, connectivity threshold, CSV output, and configurable invoice count
- **ADR-001:** Entity name generation approach — the decision on how plausible-sounding synthetic names are generated, with rationale and alternatives considered
- **Data dictionary entries:** Precise type, format, and constraint definitions for all eight invoice fields (status field entries may be left as stubs to be completed in RB-002)

---

## Sufficiency Test

This group will be assessed as complete when:

1. Every Must Have item in scope (items 1–4, 5–6, 7–9, 11 from the Scope Document) is covered by at least one Gherkin scenario
2. Every scenario is internally consistent with the domain glossary definitions
3. ADR-001 is present and records a concrete, testable approach to entity name generation
4. Data dictionary entries specify precise types and formats for all eight fields (status field values may be stubs at this stage)
5. The connectivity scenario expresses the 40% threshold as a lower-bound check (`>=`), not an exact-match check
6. The term "Business" does not appear anywhere in the artefacts — "Entity" is used throughout

---

## Files to Upload to the Requirements Coaching Task

1. `planning/01_working_brief.md`
2. `planning/02_domain_glossary.md`
3. `planning/03_scope_document.md`
4. `log/handoff_session_1_2026-04-13.md`
5. This brief: `planning/requirements_briefs/RB-001_invoice-generation-behaviours.md`
