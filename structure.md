# Phase 2: structure, module contract, flows

Approved 3 Dec 2026 as a working base. Decisions D1–D7 can still change after the references in Phase 3.

## 1. Page structure

**Desktop (1512):** two columns. Left: the form, max ~560 px. Right: the order summary, sticky.
**Mobile (390):** one column. A summary bar at the top ("Order summary · $1,370.81", expands in place), then the form.

| # | Section | Shown when | Contents |
|---|---|---|---|
| 1 | Merchant header | Always | Merchant logo/name, back to store link |
| 2 | Express checkout | ≥ 1 wallet enabled and available on this device | Wallet buttons in merchant order, "or pay another way" divider |
| 3 | Your information | Always | Fields kept from the client's design: first name, last name, email, phone (+1, required) |
| 4 | Delivery | Always (physical goods only, decided 3 Dec) | Delivery address (search + manual City/State/ZIP), shipping option as radio cards (cheapest preselected), "Billing address same as delivery" (on by default; off reveals billing address). Same fields as the client's design, ordered so shipping and tax follow the ship-to address |
| 5 | Payment | Always | Method list (see rules); card = number, MM/YY, CVV (required); ZIP comes from the billing address |
| 6 | — | — | No separate contact or billing step beyond the client's fields |
| 7 | Pay | Always | Subscription terms (if any), "Appears on your statement as …", Pay button with the amount, policy links |
| 8 | Footer | Always | "Powered by [platform]", terms, privacy |

Order summary: items (image, name, qty × unit price), promo link, subtotal, delivery, tax ("Calculated from your address" until known), total; Klarna messaging next to the total when Klarna is enabled.

**Decision: no sticky pay bar on mobile.** The total stays visible in the sticky summary bar; the Pay button stays in the flow. A sticky bottom bar would cover focused fields and the keyboard area (WCAG 2.4.11), and the reviewer asked for clean. Revisit if references argue otherwise.

## 2. Merchant configuration (what the admin panel would produce)

```json
{
  "merchant": { "name": "Northwind Supply", "logo": "…", "accent": "#…", "radius": "md", "statementDescriptor": "NORTHWIND*SUPPLY" },
  "methods": [
    { "id": "apple_pay",  "enabled": true },
    { "id": "google_pay", "enabled": true },
    { "id": "paypal",     "enabled": true, "placement": "express" },
    { "id": "card",       "enabled": true },
    { "id": "ach",        "enabled": true },
    { "id": "klarna",     "enabled": true }
  ],
  "defaultMethod": "card",
  "risk": { "threeDS": "when_required", "collectPostalCode": true }
}
```

**One order list for all methods.** Wallets render in the express row, everything else in the payment list, both in the same relative order. This answers the "two places to configure" trade-off: the merchant orders one list.

## 3. Layout rules

| Rule | Behaviour |
|---|---|
| Express row | 0 wallets → row and divider hidden. 1 → full width. 2–3 → equal columns on desktop, stacked on mobile. |
| Payment list: 0 methods | Express only. The page shows "Choose a way to pay above"; no Pay button. |
| 1 method | No selector. The method's body shows directly under a plain heading. |
| 2–4 methods | Radio cards; the selected one expands inline. Default = merchant default, else the first. |
| 5+ methods | First 4 + "More ways to pay". Not reachable with today's 6 methods (max 4 in the list); kept for future methods. |
| Unavailable on device | Hidden, not disabled. Apple Pay only on Apple devices in Safari (and supported browsers). Google Pay on the web works across major browsers, including Safari, but only shows when the buyer has it set up (`isReadyToPay`). |
| Subscription order | Methods without recurring support are hidden (Klarna by default, per assumption A3/A9). |
| Method not eligible | Hidden after a pre-check (e.g. Klarna eligibility by amount and country, run before render). Only an ineligibility found after the attempt (Klarna declines at its own step) shows "Klarna couldn't approve this order. Try another method". |

## 4. Payment module contract

Every method is one component:

| Slot | Content |
|---|---|
| Header | Radio, name, brand marks, **"what happens next" hint** |
| Body | Method-specific content (fields, bank link, redirect notice) |
| Footer | Legal text if required (ACH authorization, Klarna disclosure) |
| Pay action | Label and behaviour of the Pay button for this method |

**States (shared by all):** `collapsed` · `selected` · `validating` · `processing` · `requires_action` (3DS, sheet, popup, bank login, redirect) · `succeeded` · `failed_recoverable` · `ineligible` · `hidden`.

## 5. Per-method flows

| Method | Placement | Flow | "What happens next" hint | Pay action | Method-specific states |
|---|---|---|---|---|---|
| Card | List | Inline fields: number (formatted per brand), expiry, CVC (3 or 4 digits by brand), ZIP when no delivery address | "Your bank may ask you to confirm it's you" | "Pay $1,370.81" | Brand detected, invalid number, expired, wrong CVC length, 3-D Secure challenge (in-page), declined, fraud decline (generic copy) |
| Apple Pay | Express | Native payment sheet | (button itself) | Official Apple Pay button | Sheet cancelled = back to idle, no error; processing overlay; failed |
| Google Pay | Express | Google Pay sheet | (button itself) | Official Google Pay button | Same as Apple Pay |
| PayPal | Express (or list) | Popup window, redirect if blocked | "Opens PayPal in a secure window" | Official PayPal button | Popup blocked → redirect notice; cancelled; declined → "Try another method" |
| Bank / ACH | List | "Link your bank" (instant verification modal) or "Enter details manually" (routing + account, micro-deposits) | "Log in to your bank to link it. Payment clears in 3–5 business days." | "Pay $1,370.81 by bank" | Bank linked (bank + last 4), verification pending, mandate shown; returns happen after checkout (out of scope) |
| Klarna | List | Redirect or Klarna window | "4 interest-free payments of $342.70. Finish on Klarna." | "Continue to Klarna" | Not eligible, cancelled, approved → back to success |

### Wallets skip the form

Apple Pay, Google Pay and PayPal (express) open their own sheet or window. Name, email, phone, delivery address and billing come from the wallet; shipping options and tax are recalculated inside the sheet (shipping-address and shipping-option callbacks). Their buttons are the providers' own and start the sheet on the click, so they don't run our form validation. A one-line note under the express row says so: "Opens a secure payment sheet with your saved address and card. You can skip the form below." In the module contract this is `kind: "native-button"` (provider-owned action) vs `kind: "platform-button"` (our Pay button).

### ACH outcome

Instant bank verification → order confirmed, payment "pending" until it clears (3–5 business days). Manual entry → "Pending verification: we've sent 2 small deposits; your order ships once the payment clears." Neither is shown as an instant "succeeded".

## 6. Pay button state machine

```
idle ──click──▶ validate ──errors──▶ invalid (focus first error, announce count)
                    │
                    ▼
               processing (locked, fixed width, "Processing…")
                    │
        ┌───────────┼───────────────┬───────────────┐
        ▼           ▼               ▼               ▼
 requires_action  succeeded      declined         timeout
 (3DS / sheet /   (check →       ("Try another    ("Still confirming.
  popup / bank /  confirmation)   card or method") You won't be charged twice.")
  redirect)
        │ cancelled → idle (no error)
        └─ completed → processing
```

One idempotency key per checkout session; the button locks after the first click.

## 7. Changes from the reference review (references/review.md)

- **D9 Subscription summary:** a billing timeline ("Today: $X due" → "From Jan 3: $Y/month") and "Due today"; recurring terms in one plain line next to the Pay button.
- **D10 Calm checkout:** no pre-checked opt-ins, no urgency timers or scarcity badges, no upsell in the core checkout.
- **D11 Fewer fields:** no "Name on card" (name comes from contact/delivery); no country field for US buyers, ZIP only.
- **D12 Client field set kept (3 Dec):** physical goods only; phone stays required (delivery), CVV becomes required (risk positioning; old design had it optional).
- **Empty states:** delivery options say "Enter your address to see delivery options"; the summary shows "Delivery: after address" and "Estimated tax: based on your address" until known.
- **Help on sensitive fields:** a short "why" for email, phone and security code.
- **Trust cues are specific:** merchant identity, statement descriptor, refund policy; no vague "secure payment" lines.

## 8. Still open (Phase 3)

- D2 radio cards vs. tabs (structure close to Stripe's default accordion; the difference must come from hints, risk states, visuals, motion)
- Summary placement and style (side column vs. receipt metaphor)
- Mobile summary bar vs. alternatives
