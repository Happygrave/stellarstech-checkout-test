# Assumptions

No questions can go to the company before the deadline, so these are working assumptions. Each one gets a line in the decision notes.

| # | Assumption | Why | If wrong |
|---|---|---|---|
| A1 | The checkout is hosted by the platform and **white-label**: the merchant's brand leads; the platform appears only as "Powered by". | It's a "hosted checkout for product(s)" with a "merchant" logo slot. | Swap the theme tokens; the layout stays. |
| A2 | Buyers are mostly US consumers; prices in USD; US sales tax applies. | The audience is US SMBs. | Currency and tax lines are configurable. |
| A3 | The same checkout serves **one-off purchases and subscriptions**. Shipping appears only for physical goods; recurring terms only for subscriptions. | The platform does "sales and subscriptions". | Drop the subscription variant. |
| A4 | Guest checkout, no buyer accounts. | Nothing in the old version suggests accounts. | Add a sign-in line above contact. |
| A5 | Merchants can enable, disable and reorder all 6 methods (card + 5 new) and pick a default. | The acceptance criteria. | Fewer options; the rules still hold. |
| A6 | Wallets show only where supported (Apple Pay on Apple devices with Safari; Google Pay where available). Unsupported methods are hidden, not disabled. | Platform rules and less noise. | Show as disabled with a reason. |
| A7 | The platform's risk stance means CVV is always required, ZIP is collected for address verification, and 3-D Secure can be triggered. | "Risk-conscious" positioning; the old "CVV optional" contradicts it. | Make them merchant settings. |
| A8 | ACH uses instant bank verification first (a Plaid-style login), with manual routing and account numbers as a fallback, plus authorization (mandate) text. | Lower return and fraud risk. | Manual entry only. |
| A9 | Klarna offers "Pay in 4" and financing; eligibility is checked by Klarna, so a decline state is needed. | Klarna's model. | Simplify to one Klarna screen. |
| A10 | The demo order matches the old screens: 1 product × 2, $1,234.00 subtotal, $35.00 shipping, $1,269.00 total (we add a tax line, sample value labelled). | Continuity with their file. | Swap sample data. |
| A11 | Desktop frame 1512 × 982 (as in their file); mobile 390 wide. | Their frame size; common iPhone width. | Resize. |
