# Brief: Stellars Tech checkout test task

Senior Product Designer test task. Deadline: **4 Dec 2026, evening.**
Source: Figma file "Stellars Tech - Test Task for Senior Product Designer Position (2026) (Copy)", file key `zNt7ookPgV7ce2k1LRDYCm`.
Full plan: `Personal-website/docs/test-task-workflow/04-stellars-plan.md`.

## Goal (two sentences)

Redesign the merchant-hosted checkout of a risk-conscious US payment platform so it accepts card, Apple Pay, Google Pay, PayPal, ACH and Klarna as independent, configurable modules. The result must look modern, not boring and clean, and feel alive through purposeful microinteractions.

## Success criteria

1. Modularity is **proven**, not claimed: each method is a component with one contract (slots, states); the page follows clear rules for 1, 2–3 and 4+ enabled methods and any order; this is visible in Figma through component properties.
2. The design expresses the business: "risk-conscious, stable, trustworthy" without adding friction.
3. A fresh visual direction, not a restyle of the old UI kit; not a Stripe look-alike.
4. All 5 required microinteractions are polished: method switching, card input (formatting, brand detection, inline validation), summary update on shipping change, pay button loading → success / error, page and element entrances.
5. Key states and edge cases are covered, on desktop (1512) and mobile (390).
6. Accessible: WCAG AA contrast, visible labels, focus states, reduced motion, announced errors.
7. Short decision notes a reviewer gets in 30 seconds and can probe for 5 minutes.

## Reviewer input

"The design should be modern, not boring, and at the same time clean, with microinteractions and animations." (Reviewing designer, translated.)

**CEO (added 3 Dec):** has real design taste and wants a modern look and feel. The CEO is a judge of the visual direction, not only the design team.

**Phase 3 inspiration (user, 3 Dec), not to copy:** biite.nl, mazehq.com/platform, crox.framer.website, clay.global (+ its fintech work). Anti-reference: increase.com (boring, static). Motion and interaction come in later phases. Notes: `references/style-review.md`.

## Context

- **Company:** a US fintech platform for small and mid-sized merchants: sales and subscriptions. A "more risk-conscious alternative to Stripe": thorough underwriting from day one, fewer chargebacks, no sudden account freezes.
- **Checkout users:** the merchants' customers (buyers). Merchants configure the checkout in an admin panel (out of scope).
- **Old version:** card first, then billing, contact, shipping; CVV optional; placeholder labels; disabled Pay button; summary without tax. Full audit in the plan, section 1.

## Deliverables

1. High-fidelity screens (Figma), desktop and mobile.
2. Interactive prototype with animations: coded, deployed to a free Vercel domain from GitHub (after the user's OK), plus a screen recording.
3. Short notes on key decisions.

## Constraints

- AI use is allowed and encouraged; mention it openly in the notes.
- Build and iterate in code here first; only the approved result goes to Figma. Figma MCP calls kept to a minimum (20 reads a month).
- Real brand guidelines for Apple Pay, Google Pay, PayPal and Klarna buttons; no restyling of their marks.
- Nothing is published, pushed or sent without the user's OK.
