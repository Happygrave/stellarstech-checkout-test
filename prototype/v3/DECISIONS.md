# Decision notes: Northwind checkout (Stellars Tech test task)

## In 30 seconds

1. **The money is the hero.** One dark card shows the total, when it is charged ("Held now, charged when it ships") and the exact line the buyer will see on their statement (`NORTHWIND*SUPPLY · Pending · Visa •• 1111`). "I don't recognise this charge" is the biggest source of friendly-fraud chargebacks. Naming the charge before it happens is the risk-conscious move that costs the buyer nothing.
2. **Every method is one module with one contract.** It has a header (radio, name, marks, a hint with cost and timing), an optional body, a legal footer where the method needs one, and a Pay action. States are structure.md's: `collapsed · selected · validating · processing · requires_action · succeeded · failed_recoverable · ineligible · hidden`. The merchant keeps one ordered list. Wallets go to the express row and everything else goes to the list. The page follows fixed rules for 0 / 1 / 2–3 / 4+ methods, in any order.
3. **Risk is visible but quiet.** CVV is required and sized to the brand. The ZIP check is explained in "When you pay". 3-D Secure, ZIP-mismatch handling and "ship bank payments after they clear" are merchant rules, not buyer chores.
4. **Motion explains cause and effect.** Totals roll when shipping changes. The Pay button becomes the progress and then the result. Fields open in place and nothing jumps. On phones the sheet follows the finger. After an order is placed, the receipt repeats the statement line from the money card, now marked Pending, and a "What happens next" timeline draws itself. The money card tips slightly under the mouse, like a physical card. Reduced motion keeps the meaning and drops the movement.

## The 5 minutes behind it

| Decision | Why | Trade-off I accepted |
|---|---|---|
| Merchants set brand, methods, fields and risk rules; the platform owns the layout | Matches how Shopify splits its checkout editor, but the method rules are built in instead of needing apps. The accent colour is checked live and darkened or lightened until text reaches 4.5:1. | No custom fonts or movable blocks. |
| Contact → delivery → payment, with express wallets first | Wallet buyers skip the form entirely. Everyone else gives the details that drive tax and shipping before choosing how to pay. | One extra scroll for card buyers on phones. |
| Pay label names the action ("Pay $1,348.80", "Pay $1,348.80 by bank", "Continue to Klarna") | The buyer knows what the press does before pressing it. | The label changes with the method, so it is announced politely. |
| Pay is never disabled; pressing it with something missing takes the buyer to the problem | A disabled button doesn't say what's missing and is often skipped by screen readers. Every method fails the same way: scroll to the problem, explain it, move focus there. | One press that "does nothing" except point to the gap. |
| Bank account is set up inside its own option (link or type details); Pay never opens the bank | "Continue to your bank" read like a redirect to the buyer's own bank, which the page can't know. One place to set up, one button to pay. | Pay with no bank linked shows an error at the option instead of starting the login. |
| Ineligible methods are **hidden** by default (structure.md §3); "show greyed with reason" is a merchant setting | Fewer dead options at the moment of decision. | A buyer may not learn that Klarna exists for smaller orders. |
| Google Pay hidden on iPhone by default; a merchant can show it | Safari buyers see Apple Pay. Two wallets that do the same job add a choice and no value. Google Pay does work in Safari (`isReadyToPay`), so it stays a setting. | Chrome-on-iOS users with Google Pay lose a shortcut by default. |
| Card stays as a fallback if no enabled method works on the device | A checkout must never leave the buyer with nothing to pay with. | It overrides a "wallets only" preset on unsupported devices. |
| ZIP mismatch holds the order for review by default (merchant can decline or allow) | Many issuers return a partial or no AVS result, so a hard decline turns away good buyers. A review hold keeps the risk signal without the friction. | A held order ships a little later. |
| Phone required or optional is a merchant setting | Carriers want it for large deliveries; some merchants don't. | Optional phone means fewer delivery updates. |
| ACH: the balance is checked when the account is linked; returns (R01) are handled after checkout | A real-time "insufficient funds" result only exists with a balance check. Later returns are emailed before anything ships. | The prototype shows the balance-check result, not the later return. |
| Card: "Held now, charged when it ships" | It matches how card-not-present authorisations work. If shipping takes longer than ~7 days, the hold is re-authorised. | Re-authorisation can fail. That is a merchant-side state, out of scope here. |
| 3-D Secure drawn as the issuer's page inside our sheet, with a six-cell code that submits itself | In EMV 3DS the challenge comes from the issuer. Our frame only hosts it. Only cards get it: Apple Pay and Google Pay are already authenticated on the device (Face ID, fingerprint, passcode), PayPal and Klarna check on their own pages. | It is a stand-in, labelled as such. |
| While a payment is in flight the form rests (`inert`, dimmed) | The order can't change under a charge. QA found a method switch mid-payment. | The buyer waits up to a few seconds. |
| Errors: one summary above the form, plus a message at each field | The summary gives the count and where to start; with 3 or fewer left it links to each. It counts down and goes when nothing is left. | A blank submit still marks every field. |
| Statement line reads "Will appear as" before paying and "On your statement" after; "Pending" appears only once there is a charge | Nothing on the page suggests a charge exists before the buyer pays. | One more label in the money card. |
| Business buyers (company, PO number, tax-exempt) are offered, and a merchant setting | Office furniture is often bought by offices. Tax-exempt orders are charged and refunded once the certificate is approved, the common pattern for small stores. | Exempt buyers see tax at checkout. |
| Manual bank details go straight to "pending verification" | Typed routing and account numbers can't be checked live: the routing number is checksum-validated in the field, and a wrong account comes back as a return in 1–2 days, emailed before anything ships. | A typo is found days later, not at the button. |
| On phones the order bar with the total stays pinned at the top; the full money card sits right above Pay | The amount is always in view, and the breakdown and statement line are read at the moment of paying. | The breakdown isn't seen before the payment step. |
| Amounts use proportional figures; typed card and bank digits stay tabular | In Manrope a tabular "1" is 42% wider than a normal one, so $1,617.26 fell apart into digits. Kerning is off on amounts so a rolling total keeps its width. | The summary column aligns on the right edge, not by digit. |
| Selected options use a border and the radio; the tinted surface is kept for the money card | One emphasised surface on the page, so the total reads first. | Selected rows are quieter. |
| Second merchant (Larkspur) changes tokens only: accent, neutrals, radius, typeface (Figtree with Fraunces headings) | Shows how far a merchant can brand the page without forking components. | Layout and hierarchy stay the platform's. |
| Appearance: Light (default), Dark, or System (follows the buyer's OS) is a merchant setting | The merchant's brand decides; System honours `prefers-color-scheme` live. Dark re-maps the same roles: the accent turns light and carries dark text. | Brand marks keep their own colours. |

## Components and their states

Every state below can be reached from the Checkout setup panel ("Result of the next payment", "Page", "Form", "Data") or by typing.

| Component | States |
|---|---|
| Field | empty · focused · filled · invalid (message + summary entry) · valid on leave · disabled while paying |
| Step header | numbered · complete (check, announced) |
| Express wallet | idle · pressed · opening sheet · approved · failed (alert in the express row) · unavailable on device (hidden) |
| Payment method | idle · hover · selected (body opens) · disabled with reason · hidden when ineligible (merchant setting) |
| Card | brand detected (mark + announcement) · CVV sized to brand · number check · 3-D Secure (issuer frame) · declined · timeout |
| Bank (ACH) | link with bank · manual entry with micro-deposits · not set up on Pay (error at the option) · linked · insufficient balance · details rejected · pending after order |
| Pay in 4 (Klarna) | offered with schedule · ineligible by total or country · Klarna window · declined by Klarna |
| PayPal | secure window · window blocked → continue in this tab · declined |
| Pay button | idle (names the action, never disabled) · processing · waiting on bank · approved · failed |
| Money card | total so far (no address) · total due · statement line per method · order total after placing |
| Page | ready · loading (skeleton) · expired session · order placed (per method, with a "What happens next" timeline) |

## From this prototype to a component build

The prototype is one vanilla file that re-renders the page from state, which kept iteration fast. A production build maps it like this:

| Component | Prototype source | Props | Owns state |
|---|---|---|---|
| `Field` | `field()` | id, label, value, help, lead/trail slots, error | none (value and error come from the form) |
| `Section` | `secHead()` + `.sec` | number, title, complete | none |
| `ExpressRow` / `Wallet` | `wallet()`, `placement()` | methods, device | busy, alert |
| `PaymentMethod` | `METHODS()` + `method()` | name, hint, marks, body, footer, disabled reason | selected (lifted to the form) |
| `PayButton` | `payButton()` | label, status | none (status from the payment flow) |
| `MoneyCard` | `dueCard()` + `statement()` | totals, method, placed | none |
| `Summary` | `summary()` | order, promo | items open, promo draft |
| `Dialog` / `Sheet` | `openDialog()` + drag handlers | type, method | drag position |
| rules | `rules.js`, `data.js` | pure functions, unit-tested | none |

Height changes animate layout on small blocks only (an error line, an added field). A component build would keep the same choreography with `grid-template-rows` or FLIP on the wrapper.

## Brand marks

The rule is real brand guidelines, with no restyling. In production the express row uses the providers' own buttons:

- Apple's `<apple-pay-button>` / `-apple-pay-button`
- Google's `createButton()`
- PayPal Smart Buttons
- Klarna's official badge

The coded prototype draws stand-ins at their sizes, colours and radii. Their artwork never changes: hover lifts the button and casts a shadow around it, and press scales it. Swapping in the SDK buttons changes no layout, because each sits in a fixed slot.

## Accessibility

- Contrast: WCAG AA, with ratios noted next to the colour tokens.
- Labels: visible on every field.
- Focus: visible ring plus halo; focus is trapped in dialogs and returned to the control that opened them.
- Errors: an error summary is announced and focus moves to the first problem.
- System settings: honours `prefers-reduced-motion`, `prefers-contrast`, `forced-colors` and `prefers-reduced-transparency`.
- Hit areas: text links take 24px, and 44px on touch.

## How this was made

Designed and built with AI assistance (Claude), openly. Research, the brief audit, code, and six blind review passes (buyer, merchant, Head of Design, payments PM, front-end engineer, browser QA) were AI-assisted. Every decision above was mine to accept or reject.

## Known limits

- Static prototype: there are no real SDKs, and the providers' windows are stand-ins.
- US-first. Other countries show an import-duty estimate and US-dollar pricing; duties paid at checkout (DDP), local currencies and non-US address checks are out of scope.
- Klarna decides eligibility per buyer. The $35–$1,500 range shown here stands in for the limits in the merchant's Klarna configuration, and Klarna sets its own statement descriptor.
- Height animations use layout (small blocks only). A production build would use FLIP or `grid-template-rows`.
- The checkout is one vanilla JS file. The component contracts are documented above `field()` and in `METHODS()`.
- Device rules (which method shows on iPhone, Android, desktop) are platform rules here, with one merchant override (Google Pay on iPhone). Per-method device and amount rules would sit on each method row.
- Order maths and the card and bank rules are covered by `node --test prototype/v3/tests/*.test.mjs`.
