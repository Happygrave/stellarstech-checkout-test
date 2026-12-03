# Reference review: form decisions

17 screenshots + `ref1-key-ux-decisions.md`, reviewed 3 Dec 2026. Form patterns only; visual style is decided in Phase 3.

Sources: ref1 (Dribbble checkout), ref2 / ref3 (mobile form kit), ref5 (Notion), ref7 (On), ref8 (Skillshare), ref9 (Grok), куа10 (Workflowy), Airbnb, Dollar Shave Club (DSC), Laravel Cloud, Shop, Tripadvisor, Turo (×2), Tomorrowland, Stripe Checkout rebuild.

## Adopt

| # | Pattern | Seen in | Why it works | Applies to |
|---|---|---|---|---|
| A1 | Express wallets on top, official black/yellow buttons, "OR" divider | On, Tomorrowland, Grok, Stripe rebuild | One-tap path first; brand-compliant; universal (Jakob's law) | D1 ✔ |
| A2 | **Radio list where the selected method expands inline**, card selected by default, brand marks right-aligned, "+7" overflow for card brands | On, Tomorrowland, DSC, Shop, Airbnb, Tripadvisor, Turo | Dominant pattern; scales to 6+ methods; one decision at a time | D2 ✔ |
| A3 | Selected method's body on a subtle tinted panel | On, DSC, Shop, Turo | Common-region law: clear what belongs to the chosen method | Module contract |
| A4 | **"Another step will appear to securely submit your payment information"** + Pay button becomes "Book with G Pay" | Turo | Real-world proof of our "what happens next" hint and per-method Pay label | D3 ✔, Pay button |
| A5 | "Use shipping address as billing" on by default | On, Tomorrowland, Shop, DSC | Redundant entry avoided (WCAG 3.3.7) | D4 ✔ |
| A6 | Empty state "Enter your shipping address to view available shipping methods"; summary shows "Shipping: Enter shipping address" | On, Tomorrowland | Honest about what's unknown; no fake $0 | New: delivery + summary empty states |
| A7 | Honest tax: "Estimated tax · Based on your address", "Estimated taxes ⓘ" | Grok, DSC, Turo | US buyers expect tax; no surprise at the end | Summary |
| A8 | **Subscription clarity: timeline "Starting today → Starting Oct 29, $167.88 billed annually", "Due today $0.00", "You won't be charged if you cancel before…"** | Skillshare, Grok ("$50/month for 1 month, then $100/month") | Fewer disputes (risk positioning); best-in-class transparency | New: subscription summary |
| A9 | Promo as a quiet link ("Add promotion code", "Enter a coupon") | Stripe rebuild, Airbnb, Turo | Doesn't push buyers to hunt for codes | Summary ✔ |
| A10 | "Why" help on sensitive fields (Email ⓘ, Phone ⓘ, Security code ?) | On, Tomorrowland, DSC | Explains why data is asked; reduces hesitation | Contact, card |
| A11 | Address field with search icon (autocomplete) | On, Tomorrowland | Fewer keystrokes and errors | Delivery |
| A12 | Authorization text next to the action ("you allow X to charge your card for future payments") | Notion, Workflowy, Stripe rebuild, DSC | Required for recurring/ACH; text consent, no checkbox | Pay section, ACH |
| A13 | Bank as an equal-weight option; optional incentive ("Bank · $5 back") | Notion, Grok | Merchant lever: ACH is cheaper for them | ACH (incentive = optional merchant setting, idea for notes) |
| A14 | Progressive disclosure for rare fields ("+ Add business details") | Grok | Keeps the form short | Optional fields |
| A15 | Pay button shows the amount ("Pay $609.98") | ref1, ref3 | Goal gradient; no surprise | Pay ✔ |
| A16 | Quantity badge on the product thumbnail | On, Tomorrowland, DSC | Compact, scannable summary | Summary |

## Avoid

| # | Anti-pattern | Seen in | Why |
|---|---|---|---|
| X1 | **Two selection layers**: tabs "Pay by Card / Pay with PayPal" + tiles Card / Apple Pay / Google Pay / Alipay | ref1, ref3 | Redundant, unclear hierarchy; wallets shown as tiles instead of official buttons (brand rule break) |
| X2 | **Totals that don't add up**: left Total $609.98 includes $10 tax, right Subtotal $609.98 = Total $609.98 | ref1 | Exactly the "shallow tell" the sceptical reviewer named; kills trust in a payments product |
| X3 | Method tiles/tabs (Card · Google Pay · Bank) | ref2, Notion, Turo, Stripe rebuild | Stripe Payment Element "tabs" look → Stripe-clone risk; breaks past 3–4 methods; weak on mobile |
| X4 | Placeholder-only labels | ref2, On card fields, Tomorrowland, Airbnb | Label disappears on typing; fails accessibility |
| X5 | Pre-checked marketing opt-ins (newsletter, SMS, promotions) and **pre-checked donation** | On, Tomorrowland, Turo, Shop | Dark pattern; erodes trust; out of scope for a payment platform |
| X6 | Urgency and scarcity: countdown "hold your spot 06:41", "Likely to sell out", "Only 9 left" | Tripadvisor, On | Pressure contradicts "calm and certain"; not the platform's job |
| X7 | Mandatory "I agree" checkbox before Pay | Turo | Extra step and error source; passive consent text near the button is enough except where law requires explicit consent |
| X8 | Upsell and recommendations inside checkout ("Recommended for you", "Add to your order", "You may also like") | ref1, Shop, Stripe rebuild | Distraction at the commitment point; a merchant feature, not ours (optional module at most) |
| X9 | Removing items (×) and editing variants inside checkout | ref1 | Turns checkout back into a cart; risk of accidental removal |
| X10 | ALL-CAPS labels, long grey legal walls | Skillshare, DSC | Readability; legal text should be one clear line + link, with key terms in plain words |
| X11 | Low-contrast pastel primary button | Workflowy | Looks disabled; fails contrast |
| X12 | Vague trust copy ("Secure payment link ▾", "Secured with SSL") | ref1, Skillshare | Says nothing specific; replace with concrete cues (merchant identity, statement descriptor, refund policy) |
| X13 | Stripe Link OTP block | ref2 | Stripe-specific; not our platform |
| X14 | Country selector inside the card form for a US-only audience | Tripadvisor, Turo, Workflowy, Skillshare | Extra field; default US, ZIP only |
| X15 | "Name on card" as a separate required field | On, DSC, Shop, Tomorrowland | Not needed for US card processing; we already have the name from contact/delivery (fewer fields) |

## Interesting, not adopting (yet)

- **"Choose when to pay: Pay now / Pay over time"** (Turo) and "Pay now / Pay in 2 installments" (Shop): separates *when* from *how*. Useful with several BNPL providers; with only Klarna it adds a step. Mention in notes as a scaling path.
- Floating labels inside the field (DSC, Shop): compact and label stays visible. A valid alternative to labels above; decide in Phase 3 with the visual direction.
- Order details card with booking context (Airbnb, Turo, Tripadvisor): right for services; our merchants sell goods and subscriptions, so a product-focused summary stays.

## Effect on our decisions

| Decision | Effect |
|---|---|
| D1 Express row | **Confirmed.** PayPal appears both in express (Tomorrowland) and in the list (On, DSC, Airbnb) → our configurable PayPal placement is right. |
| D2 Radio list | **Confirmed** as the dominant pattern; tiles/tabs rejected (X1, X3). Our difference from Stripe stays in hints, states, visuals, motion. |
| D3 Module contract with hints | **Strengthened** by Turo (A4). |
| D4 Order and billing default | **Confirmed** (A5). |
| D5 Risk controls | Unchanged. Concrete trust cues replace vague "secure" copy (X12). |
| D6 ACH | Unchanged; equal-weight bank option (A13); incentive as an optional merchant setting. |
| D7 Hide unavailable | Unchanged. |
| New D9 | **Subscription summary with a billing timeline and "Due today"** (A8). |
| New D10 | **No pre-checked opt-ins, no urgency, no upsell in the core checkout** (X5, X6, X8): our "calm and certain" stance in practice. |
| New D11 | **No "Name on card", no country field for US buyers** (X14, X15): fewer fields. |
| Mobile sticky pay bar | No reference argues for it; decision stands. |

## Shopify one-page checkout (added 3 Dec)

Adopted: A17 address search + manual fallback (City · State · ZIP) and "+ Add apartment, suite"; A18 "Express checkout" label above wallets; A19 full policy links in footer (refund, shipping, privacy, terms, contact); A20 "Shipping updated" notice when a price changes (hook for the summary animation); A21 "USD" before the total; A22 lock icon in the card number field.
Avoid: "Review order" extra step, "secure and encrypted" copy (X12), name on card / country select (D11), combined "email or phone" field (client field set), "Remember me" (Shop Pay feature), billing toggle inside card panel (our client field set leads with billing address).
