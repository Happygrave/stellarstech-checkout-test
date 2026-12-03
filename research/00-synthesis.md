# Research synthesis → key decisions

Phase 1 output, 3 Dec 2026. Sources: files 01–06 in this folder. The research agents worked from knowledge without live browsing; the items below marked ✔ were verified live. Anything else quoted in the final notes gets checked first.

## Live-verified facts

| Fact | Status | Source |
|---|---|---|
| FTC Click-to-Cancel rule | ✔ Vacated by the 8th Circuit, 8 Jul 2025. FTC reopened rulemaking (ANPRM, 11 Mar 2026); no final rule. ROSCA enforcement and state auto-renewal laws still apply → show clear recurring terms. | [Gibson Dunn](https://gibsondunn.com/ftc-restarts-negative-option-rulemaking-after-eighth-circuit-vacatur-enforcement-under-rosca-continues/), [Jones Day](https://www.jonesday.com/en/insights/2026/05/ftc-revives-clicktocancel-rule-new-risks-for-subscription-businesses) |
| Klarna Pay in 4 US limits | ✔ No official fixed range; dynamic, per-purchase approval. → Never hard-code limits in the UI; show "Klarna isn't available for this order" state. | [Stripe Klarna docs](https://docs.stripe.com/payments/klarna), [Klarna US](https://www.klarna.com/us/payments/pay-in-4/) |
| Apple Pay button on web | ✔ Min height 30 px, min width 100 px (plain) / 140 px (other), default radius 4 px, radius adjustable to match other buttons. | [Apple Pay on the Web JS buttons](https://developer.apple.com/tutorials/data/documentation/applepayontheweb/displaying-apple-pay-buttons-using-javascript.md), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/apple-pay) |
| Google Pay button | ✔ Don't build your own or change font, colour, radius or padding by hand; theme, shape and corner roundness only through Google's official button API. Dark/light styles; match the size of neighbouring buttons. | [Google Pay web brand guidelines](https://developers.google.com/pay/api/web/brand-guidelines), [Google Pay merchant help](https://support.google.com/pay/merchants/answer/6288982?hl=en) |
| PayPal button | ✔ Height 25–55 px; shapes rect (default), sharp, pill; layout horizontal/vertical; fills container up to 750 px. Colour list (gold, blue, silver, white, black) is from third-party docs only. | [PayPal JS SDK reference](https://developer.paypal.com/sdk/js/v5/reference), [PayPal button style guide](https://developer.paypal.com/docs/multiparty/checkout/standard/customize/buttons-style-guide) |
| Klarna presentation | ✔ Use the Klarna badge in the method list; keep payment messaging next to the order total; when Klarna is selected, either switch to Klarna's button or keep one identical button for all providers. | [Klarna in your checkout](https://docs.klarna.com/klarna-network-distribution/before-you-start/how-to-present-klarna/how-to-present-klarna-in-the-checkout), [Klarna purchase experience](https://docs.klarna.com/klarna-payments/additional-resources/ux-guidelines/purchase-experience) |
| Labels and inline validation | ✔ Baymard: labels above fields, placeholders don't replace labels; avoid premature validation, remove the error once fixed, use positive validation; a submit-time error state is still needed. | [Baymard inline validation](https://baymard.com/blog/inline-form-validation), [Baymard form design](https://baymard.com/learn/form-design) |
| Disabled submit button | ✔ Don't disable submit while waiting for valid input (source is web.dev, **not** Baymard as the research file implied). | [web.dev payment and address forms](https://web.dev/articles/payment-and-address-form-best-practices) |
| Stripe Payment Element | ✔ Default layout is an accordion since March 2025 (tabs optional); radio buttons only in accordion; `visibleAccordionItemsCount` default 5, the rest behind "More". | [Stripe Payment Element](https://docs.stripe.com/js/element/payment_element.md), [Stripe changelog](https://docs.stripe.com/changelog/basil/2025-03-31/default-layout-of-payment-element) |
| Decline messaging | ✔ Stripe: show `fraudulent` like a generic decline, never reveal fraud suspicion. | [Stripe decline codes](https://docs.stripe.com/declines/codes) |
| Nacha WEB debit validation | ✔ Effective 19 Mar 2021: account must be validated before first use (instant verification, micro-deposits or prenotes). → Instant bank verification default, micro-deposits fallback. | [Nacha](https://nacha.org/rules/supplementing-fraud-detection-standards-web-debits) |

**Not verified and not to be quoted:** per-vendor details for Shopify, Adyen, Checkout.com, Square, Paddle, Lemon Squeezy, Mollie, Braintree; Baymard percentages beyond the 31% inline-validation figure; Klarna/PayPal pay-later dollar limits; any conversion-uplift numbers. They inform direction only.

**Implication of the Stripe check:** Stripe's default is already an accordion with radios. Our D2 (radio cards expanding inline) is structurally similar, so our difference from Stripe must come from the "what happens next" hints, the risk states, the visual direction and the motion, not from the list pattern itself. Say so openly in the notes rather than claim novelty.

## What everyone agrees on (our baseline, Jakob's law)

Express wallet row on top with an "or" divider → contact (email) → delivery (only for physical goods) → payment method list → Pay button with the amount. Two columns on desktop (form + sticky summary), collapsed summary bar on mobile. Visible labels, validation on blur, Pay never disabled, CVV + ZIP required, billing = shipping by default, phone optional, tax line, promo behind a link.

## Where we beat the baseline

1. **"What happens next" hint per method** ("You'll confirm in your banking app", "Klarna opens in a new window", "Takes 3–5 business days"). No competitor does it; it reduces drop-off at redirects.
2. **A live merchant configurator in the prototype**: toggle and reorder methods, switch theme, see rules apply live. Proves Task 1's acceptance criterion instead of claiming it.
3. **Risk as calm UX**: required CVV/ZIP, an in-page 3-D Secure step with plain copy, neutral decline copy with "Try another method", "Appears on your statement as…", one-click lock + "you weren't charged twice" on timeouts.
4. **Explicit state machine for the Pay button**, including wallets' cancel (not an error), PayPal popup blocked, ACH pending, Klarna not eligible.
5. **Mobile-first details**: sticky pay bar, summary bar whose total animates on change, numeric keypads, no input zoom.

## Key decisions (spine of the notes)

| # | Decision | Options considered | Choice and trade-off |
|---|---|---|---|
| D1 | Split methods into express (Apple Pay, Google Pay, PayPal) and list (Card, ACH, Klarna, + PayPal if no express) | One list / tabs / split | Split: wallets are 1-tap and must be prominent per brand rules; trade-off: two places to configure order |
| D2 | List layout rule: 1 method → no selector; 2–4 → radio cards expanding inline; 5+ → top 4 + "More" | Tabs / accordion / radio cards | Radio cards: scale, mobile-friendly, accessible radio-group; tabs break past 3 |
| D3 | Module contract: header (name, marks, hint), body (method content), footer (legal), states | Bespoke per method | Contract: engineers build once, admin maps 1:1; trade-off: some methods feel less custom |
| D4 | Contact → delivery → payment order; billing = shipping | Old order (card first) | Evidence-based order; the old order front-loads the hardest step |
| D5 | Risk controls visible but calm | Optional CVV (old) / heavy warnings | Required CVV + ZIP, 3DS in-page, neutral declines; trade-off: one more field (ZIP) |
| D6 | ACH: instant verification first, manual fallback, mandate text, settlement time stated | Manual only | Nacha-compliant, lower returns; trade-off: third-party bank login step |
| D7 | Unavailable methods hidden, not disabled | Show disabled | Less noise (Hick's law); admin explains why a method didn't show |
| D8 | Visual direction (decided in Phase 3) | 3 directions | — |

## Interview probes to prepare

"$12 order with only ACH and Klarna enabled", "neon-yellow merchant brand colour", "remove one animation: which?", "where does the risk positioning show?", "recovery after a failed 3DS", "what do you measure after launch?" (conversion by method, field error rate, 3DS drop-off, decline recovery rate, chargeback rate by method).

## Right size of the submission

8–14 hi-fi frames + one component-states sheet + one end-to-end working flow + the configurator; notes 600–1,000 words. No admin design, personas or long deck.

## AI-made / shallow tells to avoid (added to judges' checklist)

Indigo gradient SaaS look; totals that don't add up; perfect happy path only; UX laws cited like a checklist; components that differ between screens; invented stats; a coded prototype I can't defend.
