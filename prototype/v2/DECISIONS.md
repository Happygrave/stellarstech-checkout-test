# Decision notes: Northwind checkout (Stellars Tech test task)

## In 30 seconds

1. **The money is the hero.** One dark card shows the total, when it is charged ("Held now, charged when it ships") and the exact line the buyer will see on their statement (`NORTHWIND*SUPPLY · Pending · Visa •• 1111`). "I don't recognise this charge" is the biggest source of friendly-fraud chargebacks. Naming the charge before it happens is the risk-conscious move that costs the buyer nothing.
2. **Every method is one module with one contract.** It has a name, a hint (cost and timing), marks, an optional body, and the states `idle · selected · disabled(reason) · processing · failed`. The merchant keeps one ordered list. Wallets go to the express row and everything else goes to the list. The page follows fixed rules for 0 / 1 / 2–3 / 4+ methods, in any order.
3. **Risk is visible but quiet.** CVV is required and sized to the brand. The ZIP check is explained in "When you pay". 3-D Secure, ZIP-mismatch handling and "ship bank payments after they clear" are merchant rules, not buyer chores.
4. **Motion explains cause and effect.** Totals roll when shipping changes. The Pay button becomes the progress and then the result. Fields open in place and nothing jumps. On phones the sheet follows the finger. Reduced motion keeps the meaning and drops the movement.

## The 5 minutes behind it

| Decision | Why | Trade-off I accepted |
|---|---|---|
| Contact → delivery → payment, with express wallets first | Wallet buyers skip the form entirely. Everyone else gives the details that drive tax and shipping before choosing how to pay. | One extra scroll for card buyers on phones. |
| Pay label names the action ("Pay $1,348.80", "Continue to your bank", "Continue to Klarna") | The buyer knows what the press does before pressing it. | The label changes with the method, so it is announced politely. |
| Ineligible methods are **hidden** by default (structure.md §3); "show greyed with reason" is a merchant setting | Fewer dead options at the moment of decision. | A buyer may not learn that Klarna exists for smaller orders. |
| Google Pay hidden on iPhone by default | Safari buyers see Apple Pay. Two wallets that do the same job add a choice and no value. | Chrome-on-iOS users with Google Pay lose a shortcut. |
| Card stays as a fallback if no enabled method works on the device | A checkout must never leave the buyer with nothing to pay with. | It overrides a "wallets only" preset on unsupported devices. |
| ACH: the balance is checked when the account is linked; returns (R01) are handled after checkout | A real-time "insufficient funds" result only exists with a balance check. Later returns are emailed before anything ships. | The prototype shows the balance-check result, not the later return. |
| Card: "Held now, charged when it ships" | It matches how card-not-present authorisations work. If shipping takes longer than ~7 days, the hold is re-authorised. | Re-authorisation can fail. That is a merchant-side state, out of scope here. |
| 3-D Secure drawn as the issuer's page inside our sheet | In EMV 3DS the challenge comes from the issuer. Our frame only hosts it. | It is a stand-in, labelled as such. |
| While a payment is in flight the form rests (`inert`, dimmed) | The order can't change under a charge. QA found a method switch mid-payment. | The buyer waits up to a few seconds. |
| Second merchant (Larkspur) changes tokens only: accent, neutrals, radius, typeface (Figtree with Fraunces headings) | Shows how far a merchant can brand the page without forking components. | Layout and hierarchy stay the platform's. |
| Appearance: Light (default), Dark, or System (follows the buyer's OS) is a merchant setting | The merchant's brand decides; System honours `prefers-color-scheme` live. Dark re-maps the same roles: the accent turns light and carries dark text. | Brand marks keep their own colours. |

## Brand marks

The rule is real brand guidelines, with no restyling. In production the express row uses the providers' own buttons:

- Apple's `<apple-pay-button>` / `-apple-pay-button`
- Google's `createButton()`
- PayPal Smart Buttons
- Klarna's official badge

The coded prototype draws stand-ins at their sizes, colours and radii. They have no hover restyling, only the press. Swapping in the SDK buttons changes no layout, because each sits in a fixed slot.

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
- Height animations use layout (small blocks only). A production build would use FLIP or `grid-template-rows`.
- The checkout is one vanilla JS file. The component contracts are documented above `field()` and in `METHODS()`.
- Order maths is covered by `node --test prototype/v2/tests/totals.test.mjs`.
