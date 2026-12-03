# 02 — Payment methods in a hosted web checkout (US buyers, 2025–2026)

Scope: Apple Pay, Google Pay, PayPal, ACH debit, Klarna, and card with 3-D Secure, for a modular checkout where merchants enable, disable and reorder methods.
Method: compiled from official docs (linked) and working knowledge as of late 2026. **[UNVERIFIED]** marks figures that change often or that I could not confirm on the source page during this pass. Re-check them before quoting numbers in the deliverable.

---

## 1. Card (with 3-D Secure)

| Aspect | Detail |
|---|---|
| Flow type | Inline fields (PAN, expiry, CVC, ZIP) in PSP-hosted iframes. 3DS2 challenge, when triggered, opens as a **bank-auth modal/iframe** (frictionless in most cases) or a redirect if the PSP falls back. |
| Availability / detection | Always available. Card brand is detected from the BIN while typing (show the brand icon). |
| Recurring | Yes. Save the card with `setup_future_usage` or tokenization, plus customer consent text ("save card for future payments"). Later charges are merchant-initiated (MIT), and the initial transaction may need 3DS. |
| Limits / eligibility | None at checkout level apart from the merchant's own. In the US 3DS is **not mandated** (no SCA), so it is risk-based and challenges are rare. |
| Legal text | No mandatory text for one-off payments. For saved or recurring cards: disclose recurring terms (FTC ROSCA and state auto-renewal laws: amount, frequency, how to cancel) plus a consent checkbox or affirmative action. |
| Settlement to communicate | Authorization is instant, so "Paid" can be shown right away. |
| Failure states | Invalid number, expiry or CVC (inline validation); `card_declined` (generic); `insufficient_funds`; `incorrect_cvc`; `expired_card`; 3DS challenge failed or abandoned (`payment_intent_authentication_failure`); 3DS modal closed; processing error (retry). Show a generic message for fraud declines; don't reveal the reason. |
| Data checkout still needs | Email (receipt), cardholder name (optional per PSP), billing ZIP/postal (AVS; Stripe shows it for US by default), shipping address if physical goods. |
| Stripe Payment Element | "Card" tab/accordion item with inline fields; Link autofill may appear; 3DS is handled automatically in a modal. |
| Adyen Drop-in | "Credit or debit card" item expands to secured fields with brand icons; 3DS2 renders inside the Drop-in or a modal. |
| PayPal JS SDK | Card fields via "Debit or Credit Card" button (expands an inline guest form) or Advanced Card Fields (hosted fields). |

Sources: Stripe 3DS https://docs.stripe.com/payments/3d-secure · Stripe decline codes https://docs.stripe.com/declines/codes · Adyen 3DS2 https://docs.adyen.com/online-payments/3d-secure

---

## 2. Apple Pay

| Aspect | Detail |
|---|---|
| Flow type | **Native payment sheet** (Apple Pay sheet). On desktop non-Safari browsers (iOS 18+/macOS 15+ era), a **QR code** opens to finish on iPhone. |
| Availability / detection | Safari on iOS/iPadOS/macOS with a wallet card; since iOS 18 also third-party browsers via QR handoff **[UNVERIFIED for every PSP]**. Detection: `window.ApplePaySession && ApplePaySession.canMakePayments()`; `canMakePaymentsWithActiveCard(merchantId)` (deprecated-ish, restricted) or Payment Request API with `https://apple.com/apple-pay`. Requires **domain verification** (file at `/.well-known/apple-developer-merchantid-domain-association`) and HTTPS. PSPs return availability to you (Stripe `canMakePayment()` / Express Checkout Element `ready` event). |
| Recurring | Yes. `recurringPaymentRequest` (iOS 16+) shows the billing schedule on the sheet; the merchant token (MPAN) is preferred for subscriptions. |
| Limits | Card issuer limits only. |
| Legal text | None required by Apple beyond your own recurring terms. For recurring requests the sheet shows `paymentDescription`, `managementURL`, and the regular billing amount and interval. |
| Settlement | Same as card (instant authorization). |
| Failure states | User cancels the sheet (`oncancel`, which is **not an error**: return quietly to checkout with no error message); not available (hide button); card declined after authorization (return error to the sheet, `STATUS_FAILURE`, or show inline after close); shipping address unserviceable (update sheet with error); domain not verified (button never renders, a merchant setup error). |
| Data provided | Payment token, billing contact (if requested), **email, phone, name, shipping address and shipping method** if requested in `requiredShippingContactFields`. So the checkout can skip those fields when the wallet is used in express mode. |
| Stripe | Express Checkout Element (button above the form) and/or a "Apple Pay" tab in Payment Element (the tab opens the sheet on submit). Wallet shown only if eligible. |
| Adyen | Separate `applepay` component; in Drop-in it appears as a list item that renders the Apple Pay button. |
| PayPal JS SDK | `applepay` component (PayPal Complete Payments, US) **[UNVERIFIED availability per account]**. |

Sources: https://developer.apple.com/documentation/apple_pay_on_the_web · https://developer.apple.com/documentation/apple_pay_on_the_web/applepaysession/1778027-canmakepayments · https://docs.stripe.com/elements/express-checkout-element · https://docs.adyen.com/payment-methods/apple-pay/web-drop-in

---

## 3. Google Pay

| Aspect | Detail |
|---|---|
| Flow type | **Native payment sheet** (Google Pay overlay/popup window on desktop Chrome, bottom sheet on Android). |
| Availability / detection | Chrome and most Chromium browsers, Firefox/Safari via the popup flow; user signed into a Google account with a saved card (or can add one). Detection: Google Pay API `paymentsClient.isReadyToPay({existingPaymentMethodRequired})`, or Payment Request API `canMakePayment()`. PSP wrappers expose the same (Stripe `ready` event `availablePaymentMethods`). |
| Recurring | Yes (merchant stores PSP token; Google Pay passes a card token or DPAN). There's no Apple-style recurring sheet field; disclose terms on the page **[UNVERIFIED: Google has added "displayItems" only]**. |
| Limits | Card limits only. |
| Legal text | Google Pay API Acceptable Use Policy and Terms; your own recurring terms. |
| Settlement | Instant authorization (card rails). |
| Failure states | `CANCELED` status code (user closed it: silent return); `DEVELOPER_ERROR`; not ready (hide button); decline after token (inline error, suggest another method); **popup blocked** on some desktop browsers if not triggered by a direct click. |
| Data provided | Email, billing address, shipping address, phone (if requested), card network and last 4 digits for the confirmation. |
| Stripe / Adyen / PayPal | Same pattern as Apple Pay: Express Checkout Element / Payment Element tab; Adyen `googlepay` component; PayPal SDK `googlepay` component (US). |

Sources: https://developers.google.com/pay/api/web/overview · https://developers.google.com/pay/api/web/reference/client#isReadyToPay · https://developers.google.com/pay/api/web/reference/error-objects

---

## 4. PayPal (incl. Pay Later, Venmo)

| Aspect | Detail |
|---|---|
| Flow type | **Popup** (PayPal login/review window over a dimmed overlay, "Don't see the secure PayPal browser? Click here to continue"). Falls back to **redirect** if popups are blocked, in in-app webviews, or for server-side integrations via PSP redirect. On mobile the popup is a new tab. Venmo button (US only, mobile) uses app switch or a QR code on desktop. |
| Availability / detection | Everywhere (it's a web login). The JS SDK decides eligibility of funding sources (`paypal.Buttons({fundingSource}).isEligible()`); Pay Later and Venmo show only if eligible (US buyer, amount, merchant settings). |
| Recurring | Yes: PayPal Subscriptions API or vaulting (billing agreement / "save PayPal") with buyer consent inside the popup. |
| Limits | Pay in 4: **$30–$1,500**; Pay Monthly: **$199–$10,000** (WebBank-issued loan, APR 0–35.99%) **[UNVERIFIED, check current]**. |
| Legal text | Pay Later messaging must use PayPal's messaging component or approved copy (Truth-in-Lending compliance). No mandate text for standard PayPal. |
| Settlement | Instant to the merchant (or pending if eCheck funding: 3–5 business days, "eCheck pending" state) **[eCheck rare]**. |
| Failure states | Popup closed (`onCancel`, silent return); popup blocked (SDK shows overlay link / fallback); `onError` (generic); `INSTRUMENT_DECLINED` (**restart the flow**: call `actions.restart()` so the buyer picks another funding source in PayPal); buyer not eligible for Pay Later; currency or country not supported. |
| Data provided | Email, name, shipping address (buyer can change it in PayPal, so use `onShippingAddressChange` to recompute shipping and tax), phone (optional). |
| Stripe Payment Element | PayPal is available on Stripe for **EU/UK merchants**; for US merchants it's limited or in preview **[UNVERIFIED as of 2026]**. Presented as a tab, redirect on submit. |
| Adyen Drop-in | `paypal` component renders the PayPal Smart Buttons (popup) inside the Drop-in. |
| PayPal JS SDK | Smart Payment Buttons stack: PayPal (gold), Venmo (blue), Pay Later, Debit/Credit Card (black), each opens its own flow. |

Sources: https://developer.paypal.com/sdk/js/reference/ · https://developer.paypal.com/docs/checkout/standard/customize/handle-funding-failures/ · https://www.paypal.com/us/digital-wallet/ways-to-pay/buy-now-pay-later

---

## 5. Bank account / ACH Direct Debit

| Aspect | Detail |
|---|---|
| Flow type | **Bank-auth modal** (Stripe Financial Connections, Plaid Link, or Adyen/Trustly: choose bank, log in, choose account), or **manual entry** of routing and account number followed by **microdeposit verification** (1–2 business days, a separate later step via email link). |
| Availability / detection | US bank accounts, USD only. No device detection needed; the PSP shows it when enabled and currency=USD. |
| Recurring | Yes (strong fit for subscriptions); the mandate covers future debits. |
| Limits | PSP-imposed risk limits per transaction/week for new merchants **[UNVERIFIED values]**. Nacha same-day ACH ceiling is $1M per payment. |
| Legal text | **Required.** Nacha rules: consumer (WEB) debits need written/electronic authorization that's clear and readily understandable, states amount/timing for recurring, how to revoke, and must be retained (2 years after revocation). Stripe renders mandate text automatically in Payment Element ("By clicking [accept], you authorize [Merchant] to debit the bank account specified above for any amount owed... You can change or cancel this authorization at any time by providing [Merchant] with 30 (thirty) days' notice..."). Since **2021 Nacha requires fraud screening and account validation** for first-use WEB debits (hence bank login or microdeposits). Nacha 2026 rules add fraud monitoring for originators **[check scope]**. |
| Settlement to communicate | Debit takes **~4 business days** on Stripe to confirm success (`processing` status) **[Stripe docs say up to 4]**; returns can arrive up to **60 days** later for unauthorized (R10). UI: "Payment processing — we'll email you when it clears", order placed but not paid. |
| Failure states | Bank login cancelled (modal closed, return to method list); bank not supported, so offer manual entry; **verification pending (microdeposits)** → order "awaiting verification", email with link, expires after ~10 days **[UNVERIFIED]**; microdeposit amounts wrong (limited attempts); insufficient funds **R01** (arrives days later, async email + retry); account closed **R02**; no account **R03**; unauthorized/revoked **R07/R10**; dispute. |
| Data checkout still needs | **Name and email are required** by Stripe for ACH (mandate + notifications); bank details from the modal; billing address optional. |
| Stripe Payment Element | "US bank account" tab: shows a bank search tile grid (Financial Connections modal) + "Enter bank details manually" link + mandate text under the button. Link "instant bank payments" variant possible. |
| Adyen Drop-in | `ach` component: manual fields (account holder, routing, account number, type) plus a newer open-banking/Plaid-style flow **[UNVERIFIED]**. |
| PayPal JS SDK | Not an ACH method; buyers fund via bank inside PayPal. |

Sources: https://docs.stripe.com/payments/ach-direct-debit · https://docs.stripe.com/payments/ach-direct-debit/accept-a-payment#web-collect-mandate-and-submit · https://www.nacha.org/rules/supplementing-fraud-detection-standards-web-debits · https://docs.stripe.com/payments/ach-direct-debit#timing

---

## 6. Klarna (US)

| Aspect | Detail |
|---|---|
| Flow type | **Redirect** (Stripe/Adyen: off to Klarna hosted page then back to `return_url`) or **popup/iframe** via the Klarna Payments SDK (native widget plus authorize popup). |
| Availability / detection | US billing country, USD, amount within range, merchant category allowed. No device detection; PSP shows or hides it based on currency, amount and country. Final eligibility is decided by Klarna after the buyer enters details (soft credit check). |
| Products & limits (US) | **Pay in 4** (interest-free, biweekly): typically **$35–$1,000** for Stripe US **[UNVERIFIED: Stripe lists 0.50–10,000 USD transaction ranges overall]**; **Pay in 30 days**; **Financing** (monthly, 6–36 months, APR 0–33.99%, issued by WebBank) usually above ~$250 **[UNVERIFIED]**; **Pay now**. Klarna decides which options the buyer sees. |
| Recurring | Limited: Stripe supports Klarna for recurring/on-demand in some markets **[UNVERIFIED for US subscriptions]**; generally treat as one-off. |
| Legal text | Use **Klarna On-site Messaging** or approved copy only. Never state "no credit check", never guarantee approval, show "18+ subject to approval, see payment terms" and finance disclosures (Truth in Lending: "A higher initial payment may be required...", "Klarna's Pay in 4: CA residents loans made or arranged pursuant to a California Financing Law license"). |
| Settlement | Merchant paid in full by Klarna; the buyer sees "approved" immediately after redirect. |
| Failure states | Buyer cancels on Klarna page (`payment_intent.status = requires_payment_method` on return: show "Klarna payment was cancelled, choose another method"); **Klarna declined** (show neutral copy, don't explain credit reasons, offer other methods); session expired; amount out of range (hide method beforehand); redirect back failed (poll status / webhook). |
| Data checkout still needs | Email, **billing country**, often full billing address and phone (improves approval); shipping address. Klarna collects DOB/SSN-last-4 on its own page. |
| Stripe Payment Element | "Klarna" tab with logo + promo text ("4 interest-free payments"); submit redirects. |
| Adyen Drop-in | `klarna`, `klarna_paynow`, `klarna_account` items; redirect or embedded widget. |
| PayPal JS SDK | N/A (PayPal Pay Later is the competing BNPL). |

Sources: https://docs.stripe.com/payments/klarna · https://docs.stripe.com/payments/klarna#payment-options · https://docs.klarna.com/marketing/ · https://www.klarna.com/us/terms-and-conditions/ · https://docs.adyen.com/payment-methods/klarna

---

## 7. Brand / button rules

| Brand | Official guideline | Colour variants | Shape / size | Label text | Placement / express rules |
|---|---|---|---|---|---|
| Apple Pay | https://developer.apple.com/design/human-interface-guidelines/apple-pay · https://developer.apple.com/apple-pay/marketing/ | Black, White, White-with-outline only. Never recolour. | Corner radius adjustable (CSS `-apple-pay-button` / `border-radius` allowed); min height ~30pt, min width ~140pt **[UNVERIFIED exact]**; keep the button at least as large as other payment buttons. | Only Apple-provided types: Plain, Buy, Check out, Donate, Book, Subscribe, Continue with, Pay, Order, Set up, Top up, Reload, Add money, Rent, Support, Contribute, Tip. Localized by system. No custom text. | Display Apple Pay **prominently**, no smaller than other options, ideally first or equal in express rows. Use only for available devices (don't show "not available" state). Use the Apple Pay mark (not the button) in lists of accepted methods. Don't hide behind extra steps. |
| Google Pay | https://developers.google.com/pay/api/web/guides/brand-guidelines | Black (default) and White (with outline). | Corner radius adjustable (`buttonRadius`); min height 40px **[per guidelines ~40dp]**; button sizing `static` or `fill`. | Types: Book, Buy, Checkout, Donate, Order, Pay, Plain, Subscribe. Dynamic button shows card network + last 4 digits. No custom text. | Equal prominence to other payment buttons; don't put it below other options in a less visible way; use the mark in method lists. |
| PayPal | https://developer.paypal.com/sdk/js/reference/#style · https://www.paypal.com/us/brc/ (brand center) | Gold (recommended), Blue, Silver, White, Black. Venmo: blue/white/silver/black. Pay Later: same. | `shape`: rect, pill, sharp **[sharp added 2024]**, or custom `borderRadius`; `height` 25–55px; `layout` vertical/horizontal. | `label`: paypal, checkout, buynow, pay, installment, subscribe, donate. Tagline optional (horizontal). | Use the SDK-rendered buttons; don't create custom PayPal buttons or alter logo. Present PayPal at parity with other methods. Pay Later messaging must use the Messages component. |
| Klarna | https://docs.klarna.com/marketing/brand-guidelines/ (Klarna brand & marketing) · https://brand.klarna.com | Pink (#FFB3C7) "Klarna." badge as primary; black and white variants allowed. Don't create new colours. | Badge has fixed proportions; do not crop, stretch, rotate. Express button from Klarna Express Checkout SDK has themes (default/dark/light) and shapes (default/rect/pill) **[UNVERIFIED]**. | Use the Klarna wordmark "Klarna." with full stop; method name "Pay with Klarna" / product names ("Pay in 4"). | Use approved messaging; display Klarna at parity with other methods; don't imply guaranteed approval or "free money". |
| Card networks | Visa https://www.visa.com/brandmarks · Mastercard https://brand.mastercard.com | Use the official marks. | Equal size to each other | — | Honor all cards: the US allows surcharges with rules; show accepted network marks at equal prominence. |

Express checkout conventions (Apple Pay, Google Pay, PayPal, Link, Klarna Express): a horizontal or wrapped row of wallet buttons **above** the form, followed by an "or pay another way" divider. Buttons should be equal height and width in the row. Stripe Express Checkout Element and Adyen Drop-in enforce brand styling, so the merchant chooses only order, theme, height and radius.

---

## 8. Design implications for the modular checkout

1. **Two zones, not one list.** Wallets (Apple Pay, Google Pay, PayPal, Klarna Express) live in an *express row* that renders only when detection passes; form-based methods (card, ACH, Klarna, PayPal-as-tab) live in the *method list*. Reordering applies within each zone. Hidden-if-unavailable is the default, never a disabled button.
2. **Per-method "what we still need" matrix** drives which address and contact fields appear. Express wallets can supply email and shipping; card needs ZIP; ACH needs name and email; Klarna needs billing country and address.
3. **Flow type drives the waiting state.** Sheet: no loader on page. Popup: overlay with "continue in PayPal window" and a re-focus link. Redirect: "you'll be redirected to Klarna", plus a return handler state. Bank modal: an in-page modal. 3DS: an in-page modal.
4. **Cancel is not an error.** Sheet/popup/modal dismissals return silently to the selected method. Real declines get neutral, actionable copy ("Try another payment method").
5. **Async outcomes need post-checkout states.** ACH "processing (~4 business days)", microdeposit "verify your bank", and late returns (R01) need order-page and email states, not just checkout errors.
6. **Legal blocks are components the merchant can't remove** when the method is enabled: ACH mandate, recurring/subscription terms, Klarna/PayPal BNPL messaging. Position them next to the pay button.
7. **Eligibility rules in admin.** BNPL shows only within amount ranges, ACH only in USD, and wallets need domain verification. The admin should show *why* a method won't appear to buyers (for example "Klarna hidden: cart below $35").
8. **Subscriptions filter methods.** For recurring products: card, Apple Pay (recurring request), Google Pay, PayPal (vault/subscriptions), and ACH are OK; Klarna is limited, so grey it out in admin with an explanation.
9. **Brand constraints limit customisation.** The merchant theme may set button height, corner radius and light/dark variant only. Labels, colours and logos are fixed by the brands.
