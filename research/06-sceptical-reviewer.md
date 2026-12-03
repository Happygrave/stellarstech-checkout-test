# 06: The Sceptical Reviewer

*Persona: Head of Design at a US payments company that positions itself as the risk-conscious alternative to Stripe. I've reviewed about 200 take-homes. I have about 25 minutes for yours.*

Sources behind this view (well-known public writing; open them to check exact wording):
- NN/g, checkout usability research: https://www.nngroup.com/articles/ecommerce-checkout/ (not re-fetched for this file)
- Baymard Institute, checkout UX benchmark (average cart abandonment around 70%, form-field count, guest checkout): https://baymard.com/lists/cart-abandonment-rate
- Baymard on credit card field design: https://baymard.com/blog/credit-card-field-auto-format-spaces
- Stripe Checkout and Payment Element docs, the baseline I'll compare you against: https://docs.stripe.com/payments/checkout and https://docs.stripe.com/payments/payment-element
- Apple Pay Human Interface Guidelines (button rules): https://developer.apple.com/design/human-interface-guidelines/apple-pay
- Google Pay brand guidelines: https://developers.google.com/pay/api/web/guides/brand-guidelines
- Klarna and PayPal button and messaging guidelines: their developer portals
- Hiring-manager debates on take-homes (scope creep, unpaid work, "show your thinking, not your polish"): r/UXDesign threads and the Designer Hangout community. These are recurring discussions, not single citations.
- Material motion duration guidance: https://m3.material.io/styles/motion/easing-and-duration
- WCAG 2.2, including 2.3.3 Animation from Interactions and 3.3.x Input Assistance: https://www.w3.org/TR/WCAG22/

---

## 1. Hire vs. no hire on this exact task

**Hire, if most of this is true:**
- **Wallets come first and are decided, not decorated.** Apple Pay and Google Pay sit at the top as express checkout and appear only on a supported device and browser (you say which shows where). Below them comes "or pay with" and the method list. You show that you know the Apple Pay button can't be restyled.
- **The modular system is real.** I can see one method component with defined states: collapsed, selected, expanded, loading, unavailable, error. I can see what happens with 1 method enabled and with all 6. I can see a reorder, and a merchant-disabled method that simply isn't rendered. That's the whole of Task 1. If I can't picture the admin config from your component spec, you didn't do Task 1.
- **The risk positioning shows up in the UI.** This is our differentiator, and most candidates ignore it. ACH needs a mandate and authorization text, a verification path (instant via a Plaid-like flow vs. micro-deposits), and an honest "funds settle in 3–5 business days" line. Klarna shows the installment math and its own legal line. 3DS or step-up auth is a planned state, not a surprise. Address and ZIP (AVS) and CVC are there because they cut chargebacks, and you say so.
- **The visual redesign has a point of view.** A layout change counts, not just new colors on Stripe's two columns. Examples: summary-first on mobile, a sticky total, a progressive single column. You can explain why it builds trust without making checkout feel like a bank form from 2009.
- **Motion has a job.** Every animation either confirms an input, shows a cause and its effect (shipping change → total updates, with the changed number marked), or covers a wait. Durations sit around 150–300 ms. Reduced motion is handled.
- **The errors are better than the happy path.** You show a declined card, insufficient funds, an expired card, ACH verification failed, a network timeout, and a double-click on Pay (idempotency: the button locks).
- **The notes are short and opinionated.** They include at least one decision you rejected, and why.

**No hire, if any of these:**
- The page is a Dribbble shot: glassmorphism, gradient blobs, a 3D card that flips. Nobody can ship it as a hosted checkout that merchants theme.
- Five payment methods are stacked as five big equal buttons with no hierarchy.
- There's no mobile view. More than half of checkout traffic is mobile, and that's where wallets matter most.
- The "prototype" is click-through hotspots with a dissolve transition, labeled "interactive prototype with animations".
- Nothing addresses fraud, trust, or compliance for a company whose whole pitch is risk.
- There's a 40-slide deck or a case study longer than the work itself.

---

## 2. The 10 most common mistakes on checkout tasks

1. **Wallets buried in a radio list, or styled off-brand.** Apple and Google have strict button rules. Breaking them tells me you've never shipped one.
2. **Showing every method everywhere.** The design ignores device support (Apple Pay on Android Chrome?), currency, and merchant config. A modular system means conditional rendering.
3. **Treating ACH like a card.** No account verification, no mandate text, no settlement-time messaging, no failure-after-success state (an R01 return days later).
4. **Klarna as just a logo.** No installment breakdown, no redirect or modal explanation, no "eligibility decided by Klarna" state.
5. **Card field theatre.** A flipping 3D card, or brand detection that animates more than it informs. Common misses: Amex 4-6-5 formatting, a CVC that changes to 4 digits for Amex, paste handling, autofill (`autocomplete="cc-number"`), the numeric keypad on mobile, and validation that fires on every keystroke instead of on blur or once the field is complete.
6. **Validation that yells too early.** The field goes red after 2 digits. Error copy reads "Invalid input" instead of "This card number is 1 digit short."
7. **The summary updates silently, or too loudly.** Either the total changes with no cue, or the whole column bounces. Animate the delta only, and mark the changed line for a moment.
8. **A pay button with no state machine.** Missing are disabled vs. enabled rules, loading that keeps the button's width, a lock against double submission, success that hands off to a confirmation, and an error that returns focus to the cause. Also missing: the 3DS challenge sitting between loading and success.
9. **Ignoring trust and legal basics.** No merchant identity at the top (who am I paying?), no return policy or terms link, no clear total with tax, and either no security reassurance or a pile of fake "256-bit secure!" badges.
10. **Accessibility as a footnote.** Contrast on the "fresh" palette fails. Animations ignore `prefers-reduced-motion`. Errors aren't announced to screen readers. Focus is lost on method switch.

Bonus mistake: redesigning only the desktop and calling the mobile view "responsive".

---

## 3. What makes me suspect AI-generated or shallow work

AI use is allowed. **Unexamined** AI output is what I reject. My tells:
- **The generic SaaS look:** an Inter-ish font, an indigo/violet gradient, 16px radius on everything, soft shadows, an emoji or sparkle icon. It's pretty, but no different from 10,000 other pages.
- **Placeholder data that doesn't add up.** The subtotal plus shipping plus tax doesn't equal the total. The card number is 4242… but the detected brand is Mastercard. A US merchant shows VAT. A Klarna "4 payments of $X" doesn't divide.
- **Notes full of buzzwords and empty of decisions:** "seamless, frictionless, delightful, intuitive, modern." Every decision gets a rationale, but none mentions a trade-off or anything the candidate decided against.
- **UX laws cited like a checklist** (Hick's, Fitts's, Jakob's) with no link to a specific pixel decision.
- **Inconsistent components between screens.** The radius, spacing, or icon set changes from screen to screen, which suggests separately generated images that were never systematized.
- **A coded prototype that's too good next to thin reasoning.** It's fine to vibe-code it. But if you can't tell me in the interview why the easing is what it is, or what the component API is, someone (or something) else made the decisions.
- **Edge states missing in a suspiciously polished deck:** a perfect happy path and zero declines.
- **Invented stats** ("reduces abandonment by 35%") with no source.

What I *want* on AI: one honest paragraph saying what you used it for (prototype code, copy variants, edge-case enumeration), what you threw away, and what you checked by hand. That paragraph helps you.

---

## 4. What I'd probe in the follow-up interview

- "A merchant enables only ACH and Klarna on a $12 order. Walk me through what the buyer sees." (Klarna minimums, ACH friction on small tickets. Do you push back on the merchant config?)
- "Why are wallets above the card form? When wouldn't they be?" (B2B merchants, high-ticket orders, ACH-first merchants.)
- "Show me the component spec. What props does the admin actually control?" (Order, enabled, default selected, maybe display variant. What's NOT merchant-controllable, and why?)
- "Where does our risk positioning appear in your design? What did you add that Stripe doesn't show?"
- "The payment fails after 3DS. What happens to what the user typed, and where does focus go?"
- "Defend one animation. Now kill one. Which goes first if engineering gives you half the time?"
- "How does this survive merchant branding? Their primary color is neon yellow." (Theming tokens, contrast guardrails.)
- "What would you measure after launch?" (Conversion by method, time to pay, decline rate, ACH return rate, chargeback rate by method, error recovery rate.)
- "What did AI do here, and where was it wrong?"
- "What did you deliberately leave out?"

---

## 5. How much is too much

- **Time:** If the brief implies 6–10 hours and you visibly spent 40, that's a judgment problem, not a dedication badge. Say how long you spent.
- **Screens:** About 8–14 hi-fi frames is right. That covers desktop default, desktop with each method expanded (or a single "method states" sheet), mobile default plus 2–3 key states, card error states, pay loading/success/error, and the ACH and Klarna flows in brief. One component sheet for the modular payment method with all its states. Thirty or more frames means you couldn't edit yourself.
- **Prototype:** One flow that really works with real motion (method switch → card entry → shipping change → pay → error → retry → success), plus a reduced-motion toggle if you're showing off. Not 12 disconnected flows.
- **Notes:** 1–2 pages, or about 600–1,000 words. Bullets with headings: problem framing, the 5–7 key decisions with trade-offs, motion principles (durations and easing in one table), risk and compliance considerations, what you'd test, what you cut, how you used AI. If I need a coffee to finish your notes, they're too long.
- **Do NOT** design the admin (out of scope; a small "how merchant config maps to this" diagram is enough), do a fake user research study, write personas, or rebrand the company.

---

## 6. What would genuinely impress me in 2026

- **A real coded prototype** (React/Framer/Rive, vibe-coded is fine) where the card field actually formats, detects the brand, validates, and the total animates. Bonus if it reads the merchant config from a JSON object I can edit live to reorder and disable methods. That proves Task 1 in 10 seconds.
- **Risk turned into UX:** a smart step-up moment that feels reassuring, not punitive. Honest ACH settlement messaging. A dispute-reducing line such as "This charge will appear as ACME*STORE on your statement." That last one is a real chargeback driver and almost nobody thinks of it.
- **Motion with a system:** 3 durations and 2 easings, documented. Number-roll on total changes. A pay button that morphs into a progress state and then to a checkmark without layout shift. A 3DS hand-off that doesn't feel like a crash. All of it degrades cleanly with reduced motion.
- **Mobile-first thinking:** a sticky pay bar with the total, a collapsible order summary, and a wallet-first view that gets a returning user to Pay in one tap.
- **Edge-case rigor shown compactly:** one dense "states matrix" board beats 20 screens.
- **Taste with restraint.** It reads as modern and not boring through typography, spacing, and one confident accent, not effects. Our designer's "modern, not boring, yet clean" means *exactly* that.
- **Self-critique:** "Here's what I'd test first because I'm least sure about it." That one sentence moves me more than another polished screen.

**Bottom line:** I'm hiring someone who'll protect conversion *and* chargeback rates while making it look good. Show me you know the difference between a checkout that photographs well and one that takes money safely.
