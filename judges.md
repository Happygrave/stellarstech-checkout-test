# Judge briefs

Blind judges for the checkout prototype. Run them in parallel; only the QA judge uses the browser.
Shared inputs: `brief.md`, `structure.md`, `rubric.md`, source in `prototype/v2/`, screenshots in
`.taste-skill/judges/<order>/` (desktop 1440, tablet 768, mobile 390).
Shared rules: verify every defect in the source before stating it (file:line or screenshot name);
rank findings P1 / P2 / P3 with a concrete fix; under 500 words.

## 1. Mobile buyer
First-time buyer on a phone, not technical, cautious about paying online. Scores 1–4: trust without
friction, clarity of what you pay and when, method choice and its consequences, visual quality,
copy, errors and recovery, accessibility on a phone, confidence to pay. Answers: is it boring, does it
look AI-made or templated, any shallow tells.

## 2. Merchant
Owner of a small US office-furniture store. Scores: brand fit, modularity (enable, disable, reorder,
device and eligibility rules), conversion, risk and chargeback protection, second theme, states,
copy, would I switch.

## 3. Head of Design
Fintech Head of Design hiring a Senior Product Designer. Scores: point of view, typography, spacing
and rhythm, hierarchy, component consistency (checkout, dialogs, alerts, setup panel), colour and
contrast, responsive at 390, would I hire. Answers: boring, templated where, what to probe.

## 4. Payments and risk PM
Payments and risk PM (cards, ACH, BNPL, wallets, 3-D Secure, disputes) at a US platform positioned as
"a more risk-conscious alternative to Stripe".

**Read `brief.md` first and judge against it, not only against payments practice.** For each of the
7 success criteria (the acceptance criteria) in `brief.md`, give a verdict (met / partly / not met)
with evidence from the source or screenshots, and name what is missing. Check the deliverables and
constraints too: real brand rules for the Apple Pay, Google Pay, PayPal and Klarna buttons; the
module contract and the 0 / 1 / 2–3 / 4+ method rules in `structure.md`; the required states.

Then score 1–4: card risk controls (CVV, AVS/ZIP, 3-D Secure), decline and timeout handling, ACH
(verification, mandate, pending, returns), BNPL (eligibility, disclosure, schedule), wallets (device
rules), statement descriptor and charge timing, tax / shipping / international, overall payments
know-how. List any factual error about how a method really works.

## 5. Front-end engineer
Senior front-end engineer who would build it. Scores: token discipline, component contract as code,
state coverage vs `structure.md`, accessibility semantics, keyboard and focus, responsive CSS, data
correctness, handoff readiness. May run `node --check` and small node scripts on `data.js`.

## 6. QA (browser)
Tests dependencies in its own browser tab at `http://localhost:8770/v2/index.html`: setup panel
(device × methods × PayPal placement × presets × risk rule × hide ineligible; theme; form, data and
page states), country → phone, address, shipping, tax, import VAT, Klarna; state → tax; order size →
Klarna; shipping and promo → totals and the Pay in 4 split; method → Pay label, statement line,
checks; card validation; every outcome per method; bank and wallet flows; focus and announcements;
changes made while a payment is processing. Reports bugs with repro steps, expected vs actual, and a
dependency-coverage score out of 10.
