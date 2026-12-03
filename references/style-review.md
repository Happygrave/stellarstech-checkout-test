# Style references: what to take, what to avoid

Phase 3, 3 Dec 2026. Five sites from the user, viewed live at 1440 px (screenshots, computed styles). Inspiration only: nothing is copied. Motion and interaction are noted but belong to later phases.

## Per site

### Biite (biite.nl), marketing agency
- **Seen:** warm off-white ground (#FFFEF7), deep navy ink (#101731), one coral accent (#FF5757) used only on the CTA and the full stop of the headline. Display in Oxygen 700 at 66 px with tight tracking (−0.04em); body in Switzer. Hero = a real-looking analytics card (Leads 422, Traffic 17,941, Conversion 2.4%) plus a node diagram, and a **handwritten annotation with an arrow** ("Groei die blijft"). Soft tone-step panels (no borders, no shadows), large radius, pill CTA with an arrow.
- **Take:** one accent used sparingly; a real interface fragment instead of illustration; one human, handwritten-feeling note as the single warm touch; panels separated by tone, not lines.
- **Avoid:** cream + coral is close to the "assistant palette" on our ban list. Take the proportions, not the colours.

### Maze (mazehq.com/platform), security platform
- **Seen:** near-black blue ground (#000D16), white type in Saans 500 at 75 px, one teal accent used on a phrase in the headline. Real product UI as the hero. Dot-matrix / dithered texture around the product shot; isometric layered illustration ("product layer, validation layer…"); square buttons with corner brackets; visible grid.
- **Take:** security can look calm and premium, not alarming; the idea of **layers of protection** drawn literally (maps to our risk controls: CVV, address check, 3-D Secure); confident type at a large size.
- **Avoid:** a fully dark checkout (merchants' brands and trust norms are light; dark forms raise contrast and autofill issues); crop-mark buttons, hairline grids and coloured words in headlines (house ban list).

### Crox (crox.framer.website), engineering studio template
- **Seen:** cool grey ground (#E3E7EB), black ink, safety orange (#FF5F14). Giant display caps in Apfel Grotezk; Geist for text. **A "System status" spec sheet with dotted leaders** (Repeatability ±0.008 mm · Field recalls 0 · First reply 2 days). Hard 2 px borders, square corners, whole blocks of flat colour (orange, black, white) as a mosaic.
- **Take:** the spec sheet with leaders is exactly the material for **the order summary as a precise statement** (item ····· $1,234.00). Square, engineered geometry reads as "built to not fail", which is our risk-conscious message. Flat colour blocks instead of cards.
- **Avoid:** uppercase labels everywhere, marquee tickers, giant brand word as decoration. A checkout must stay quiet around the form.

### Clay (clay.global, /fintech, work: Tipalti, Lulo Bank, Marqeta)
- **Seen:** the agency itself: dark ground, white sans, black/white pill buttons, a 3D object hero. Its fintech work is what matters:
  - **Tipalti:** a **whole field of saturated brand yellow** as the header band, white UI cards set on it, black pill buttons.
  - **Lulo Bank:** navy + acid lime, rounded data panels, progress rings, very legible numbers.
  - **Marqeta:** purple fields and a 3D card. Purple is Stripe territory: avoid.
- **Take:** fintech can be **bold through one big field of colour** plus very legible numbers; the product UI stays white and simple on top of it. Numbers are the hero.
- **Avoid:** purple/indigo, 3D blobs and glossy renders, neon on navy for a checkout (too loud for the commitment moment).

### Increase (increase.com): the anti-reference
- **Seen:** everything at one scale: a ~32 px headline with a grey second half, light-grey rounded cards in a uniform grid, tiny icon chips, monospace captions, hairline frame lines, a pastel gradient testimonial card. Well made, nothing wrong, nothing to remember.
- **Learn:** "boring" here is not a lack of polish. It's **no focal point**: no size contrast, every block the same weight, grey on grey. Our checkout must have one dominant thing per screen.

## What the liked references share

1. **One confident accent on a calm ground**, used on the action and at most one other thing. Never a gradient, never purple.
2. **Strong size contrast.** A display size around 4–5× the body size. In a checkout, the natural big moment is **the amount**: the total, and the Pay button with that amount.
3. **Real interface as the picture.** No illustrations or stock imagery; the product's own numbers and components carry the look.
4. **One material idea from the subject's world**: Crox's spec sheet, Biite's handwritten note, Maze's layers. For payments, the honest materials are the **receipt / statement** (leaders, totals, the statement descriptor), the **card itself**, and the **layers of protection**.
5. **Flat fields and tone steps instead of borders and shadows.**

## Constraint the references don't have

Ours is a **merchant-hosted** checkout. The buyer sees Northwind Supply's brand; the platform is "Powered by". So the accent must be a **merchant token** (any hue works), and our identity must come from things a merchant can't change: structure, type scale, the summary treatment, the risk states and, later, motion. Each direction will be shown in two merchant skins to prove this.

## Consequence for the three directions (proposal)

| | A · Statement | B · Layers | C · Field |
|---|---|---|---|
| From | Crox spec sheet + Biite restraint | Maze layers + Lulo legible numbers | Tipalti colour field + Biite warmth |
| Idea | The order summary is a precise statement: leaders, tabular figures, the total set very large | Protection made visible: the payment area is a distinct secure layer; risk controls shown as calm, quiet confirmations | The merchant's colour as one whole field (header band / summary), white form on top, the amount as the hero |
| Geometry | Square, engineered, 2 px structure only where it's a real table | Soft depth through tone steps, generous radius on the payment layer only | Large radius cards on a coloured field, pill buttons |
| Risk | Can look cold | Can drift to "dark security product" | Can look like a marketing page; colour fights wallet buttons |
