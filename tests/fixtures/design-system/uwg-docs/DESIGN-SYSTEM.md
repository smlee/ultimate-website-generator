# Design System: Fixture

## 1. Tokens Used
Every value comes from DESIGN.md by name: {colors.primary} for the action, {colors.bg} for paper, {typography.display} for headings.

## 2. Atoms
| Name | Purpose | Variants | States | Responsive | A11y | Motion | Path |
|---|---|---|---|---|---|---|---|
| Button | The one primary action per view | primary, quiet | default, hover, focus-visible, active, disabled, loading, error, empty n/a: no content slot, success | full width under 480px | native button, 44px target | fade-in | `src/components/atoms/Button.tsx` |
| Link | Inline navigation in body copy | inline, nav | default, hover, focus-visible, active, disabled n/a: links never disable, loading n/a: static, error n/a: static, empty n/a: static, success n/a: static | wraps with text | underline offset 3px, visible focus ring | n/a: static label | `src/components/atoms/Link.tsx` |

## 3. Molecules
| Name | Purpose | Variants | States | Responsive | A11y | Motion | Path |
|---|---|---|---|---|---|---|---|
| Field | Label, input and help text as one unit | text, email | default, hover, focus-visible, active, disabled, loading, error, empty, success | stacks label above input under 480px | label for, aria-describedby on help and error | fade-in | `src/components/molecules/Field.tsx` |

## 4. Organisms
| Name | Purpose | Variants | States | Responsive | A11y | Motion | Path |
|---|---|---|---|---|---|---|---|
| Header | Brand mark, navigation and the call action | home, inner | default, hover, focus-visible, active, disabled n/a: always live, loading n/a: static, error n/a: static, empty n/a: static, success n/a: static | menu button under 768px | nav landmark, skip link first | signature | `src/components/organisms/Header.tsx` |

## 5. Templates
| Name | Purpose | Variants | States | Responsive | A11y | Motion | Path |
|---|---|---|---|---|---|---|---|
| Page Shell | Header, main and footer frame for every route | default | default, hover n/a: frame, focus-visible n/a: frame, active n/a: frame, disabled n/a: frame, loading n/a: frame, error n/a: frame, empty n/a: frame, success n/a: frame | fluid 360 to 1440 | one main landmark, lang set | n/a: frame only | `src/components/templates/PageShell.tsx` |

## 6. Pages
| Page | Comp | Template |
|---|---|---|
| Home | index.html | Page Shell |

Every approved comp maps to one template above.

## 7. Motion Inventory
| ID | Trigger | Properties | Duration | Easing | Sequence | Budget | Reduced motion |
|---|---|---|---|---|---|---|---|
| signature | header mark on first load | clip-path, opacity | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | mark then nav | one-shot | instant, no clip |
| fade-in | element enters the view | opacity, transform | 240ms | ease-out | none | scroll-linked | opacity only |

## 8. File Structure & Layer Rules
| Layer | Path | May import |
|---|---|---|
| atoms | `src/components/atoms` | tokens only |
| molecules | `src/components/molecules` | atoms |
| organisms | `src/components/organisms` | atoms, molecules |
| templates | `src/components/templates` | organisms |

## 9. Catalog & Tests Plan
The specimen page is the catalog. Each component gets a render test per state and an axe pass in the build step.

## 10. Reference Work
The motion and type follow the brand-kits references in PROJECT-RULES §1; the header mark studies the scroll-linked hero there.
