# Phase 3: first static design draft, build plan

Goal: one board with 3 visual directions of the same approved wireframe, static (no motion, no interaction), desktop 1512 + mobile 390, so you can pick one. Then DESIGN.md.

Scope per direction: **one screen** (checkout filled, card selected, all 6 methods, iPhone Safari). Nothing else: no error/3DS/success states, no empty state, no merchant skins yet.

## Inputs (fixed)

- Structure, fields, copy and data: approved wireframe + `structure.md` (D1–D12).
- Style references: `references/style-review.md` (Crox precision, Maze calm; partly dark only).
- Rules: `rubric.md` ban list, taste skill app-screen rules (§8 forms, §9 type/colour, §12 phone, §13 house rules), WCAG 2.2 AA.
- Base app style from the taste skill: **`achromatic-ledger`** (dealt for "finance, detail screen"): no colour in the chrome, money in ink, one primary action, one hue only where it means something. The hue is the **merchant accent token**. Chosen because a checkout is a money screen used once, quickly, and the merchant owns the colour.
- Astryx used as a rulebook only: type ratio 1.2, 4 px spacing steps, radius by role, adjacent type roles differ by a full step or a weight.

## Steps

1. **Data file** (`prototype/directions/data.js`): merchant, items, shipping options, tax, totals computed from rows, `console.assert` that subtotal + shipping + tax = total and that the Klarna split sums. Every direction renders from it, so numbers can't drift.
2. **Screen question and hierarchy** (taste §2.2). Question: "What exactly am I paying, and is it safe to pay here?"
   - Biggest: the total and the Pay button with the same amount.
   - Read first: express wallets, then the form in order.
   - The trust facts sit next to the action, not in a footer: statement descriptor, refund policy, where the card data goes.
3. **Shared components, built once** and themed by tokens: text field, select, phone with country code, address with search, shipping option card, checkbox, payment method row (collapsed and selected), card fields with brand marks, wallet buttons (black Apple Pay, Google Pay, gold PayPal, drawn to their brand rules), Pay button, summary rows, product thumbnail (drawn in code, no stock photo), one outline icon set. No emoji (judge fix).
4. **Three directions**, each with one face (signature element) and its own type, radius and surface choices:

| | A · Statement | B · Secure layer | C · Dark ledger |
|---|---|---|---|
| Signature | Order summary as a precise statement: item ···· price leaders, tabular figures, the total as the largest figure on the page | The payment section is a visible secure layer: one tone step, its own header, specific risk facts as quiet confirmations (security code checked, ZIP matches billing, where card data goes) | A's precise light form beside a dark summary column; on mobile, a dark summary bar at the top |
| Reference | Crox spec sheet, minus the blocks | Maze calm and layers, light | Partly dark, as agreed |
| Geometry | Tight radius (6/4), 1 px structure only in the statement | Soft radius on the layer (16/10), tight elsewhere | Tight radius, dark surface #111 |
| Type | One grotesk with true tabular figures (shortlist: Geist, Inter Tight, Schibsted Grotesk), checked in the browser | Same family rules, a different face | Same as A |

5. **Board** (`prototype/directions/index.html`): three columns, desktop frame scaled to fit plus the 390 mobile frame under it, a one-line idea per direction. Static, plain HTML/CSS.
6. **Gate** (taste skill): `lint.mjs --app` and `inspect.mjs --app` on each direction at 1440 / 768 / 390. Fix every FAIL; defend or fix every WARN.
7. **Look and critique**: read every screenshot and answer the 7 app-screen questions in writing (biggest thing = the question? edges aligned? colour only on action/status? numbers add up? zeros and dashes? legends? phone). Detail pass with **emil-design-eng** (fields, buttons, focus, spacing) and **apple-design** (type tracking/leading, depth on layer B). Up to 3 rounds. Impeccable is not used here (polish only, later).
8. **Contrast check** on every text tier and the merchant accent on white (≥ 4.5:1 for text, ≥ 3:1 for field borders and focus rings).
9. **Hand-off to you**: board screenshots, one paragraph per direction (idea, why it fits the brief, its risk), my recommendation. You pick or merge.
10. **After your pick** (next step, not in this draft): DESIGN.md (tokens, type scale, radius, spacing, merchant-changeable tokens), one glimpse frame in a second merchant's colours, then states and Figma.

## Out of scope for this draft

Motion, hover/press, error/decline/3DS/success, empty form, admin, Figma, Vercel, merchant skins.
