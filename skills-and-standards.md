# Skills and standards, per phase

Each skill is run with its own playbook, not just named. After each one I report which commands I used, and you can ask me to show my work.

## Skills by phase

| Phase | Skill | Used for | Rubric # |
|---|---|---|---|
| 1 Research | `deep-research` (parallel agents) | Checkout UX evidence, 5 methods, brand rules, competitors, risk UX | 1, 3 |
| 2 Structure | No design skill: IA, module contract and wireframes are my and your thinking | Product context; IA and module contract | 2 |
| 3 Direction | **`design-taste-frontend`** (lead skill for creation) | References, 3 directions, art direction, slop inspector | 4 |
| 3–5 Direction & build | `emil-design-eng` | Component polish, interaction feel, the "invisible details" | 4, 5 |
| 3–5 Direction & build | `apple-design` | Apple-level type, depth, materials, fluid physical motion | 4, 5 |
| 5 Polish | `impeccable` polish, typeset, harden, adapt, clarify (polishing only, after the direction is set) | Craft, robustness, mobile, copy | 4, 6, 7 |
| 5 Build | `break-ui` | Worst-case data, long text, extreme values | 6 |
| 5 Build | `mobile-native` | 390 px: safe areas, input zoom, tap states, keyboard types | 6, 7 |
| 6 Motion | `animate` | Each microinteraction: purpose → property → curve → duration → interruption | 5 |
| 6 Motion | `choreograph` | Page entrance, method switch, summary update as one sequence | 5 |
| 6 Motion | `find-animation-opportunities`, `remove-animations` | Add where it explains, cut where it decorates | 5 |
| 6 Motion | `animation-performance` | Compositor-only properties, 60 fps | 5 |
| 6 Motion | `improve-animations`, `emil-design-eng` | Motion audit | 5 |
| 7 Judges | `impeccable` critique + audit; taste inspector; blind persona agents | Independent scores against the rubric | all |
| 8 Notes | `impeccable` clarify / distill; `humanizer` | Short, human decision notes | 8 |
| Figma | `figma-use` (Figma MCP skill) | Approved result only: components, variants, properties, variables | 2 |

## Process from the video (Leon Lin), applied

References as images (9–12) → 3 directions side by side → a number for the bar, corrected by your score → ban the slop (taste inspector) → static first, motion last → specific feedback → judges that didn't build it.

## UX laws we'll apply (and where)

| Law | Where it drives a decision |
|---|---|
| Hick's law | Method count rule: 1 → no selector, 2–3 → tabs, 4+ → list; express row limited to wallets |
| Fitts's law | Full-width Pay button; large tap targets (≥ 44 px) on mobile; express buttons in thumb reach |
| Jakob's law | Familiar checkout order (contact → delivery → payment) and official wallet buttons |
| Doherty threshold (400 ms) | Feedback on every action within 100 ms; skeletons, not blank waits |
| Goal-gradient effect | Visible progress through sections; the Pay button shows the exact total |
| Law of proximity / common region | Grouping fields per section; each method module as one region |
| Peak-end rule | Polished success moment; graceful decline recovery |
| Tesler's law | Complexity (risk checks, formatting, brand detection) absorbed by the system, not the buyer |
| Postel's law | Accept spaces/dashes in card numbers, any phone format; normalise silently |

## Checkout best practice (Baymard-level)

- Guest checkout; contact → delivery → payment → pay
- "Billing same as shipping" on by default
- Single-column form; persistent visible labels; no placeholder-only fields
- Correct input types and `autocomplete` attributes (cc-number, cc-exp, cc-csc, postal-code, email, tel)
- Inline validation on blur, not on every keystroke; positive confirmation for complex fields
- Errors say what's wrong and how to fix it, next to the field
- No disabled Pay button; on submit, focus the first error
- Total always visible; Pay button shows the amount
- Explain why phone is needed or make it optional
- Trust cues near payment, quiet and specific (not badge clutter)

## Accessibility (WCAG 2.2 AA)

- Contrast: text ≥ 4.5:1, large text and UI parts ≥ 3:1, including error and focus states, in both themes
- Visible focus ring on every interactive element (2.4.7, 2.4.11 focus not obscured)
- Full keyboard path through the checkout, including method switching (radio group / tabs semantics)
- Labels tied to inputs; errors linked with `aria-describedby`; error summary announced
- Live regions for total changes and payment status (polite), errors (assertive)
- Target size ≥ 24 px (2.5.8), 44 px on touch
- `prefers-reduced-motion`: replace movement with fades, keep feedback
- No information by colour alone (errors have icon + text; card brand has a label)
- Accessible authentication (3.3.8): no blocked paste in card or bank fields
- Redundant entry (3.3.7): never ask for the same data twice (billing = shipping default)
- Language, page title, landmarks, heading order

## Honesty

Skills don't guarantee the score. Independent judges and your scores decide it. If a phase falls short, I'll say so with the number, not round it up.
