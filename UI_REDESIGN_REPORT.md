# JEE Practice Lab — UI Redesign Report

**Project:** JEE Practice Lab  
**Report date:** 2026-12-07  
**Status:** COMPLETE — premium tactile 3D-inspired redesign applied

---

## 1. Design Direction

**Premium editorial + tactile 3D-inspired academic interface.**

### Character
Exact, calm, technical — exam hall and engineering drafting desk.

### World
An exam hall and engineering drafting table — surfaces of paper, ink, graphite, and drafting tools.

---

## 2. Colour System

### Warm Neutral Foundation

| Token | Dark Theme | Light Theme | Usage |
|---|---|---|---|
| `--bg` | #F3F1EC | #F3F1EC | Primary background |
| `--surface` | #FAF9F6 | #FAF9F6 | Raised surfaces |
| `--surface-raised` | #FFFFFF | #FFFFFF | Elevated surfaces |
| `--text-primary` | #252522 | #252522 | Primary text |
| `--text-secondary` | #77766F | #77766F | Secondary text |
| `--border` | #E2DED5 | #E2DED5 | Quiet hairlines |
| `--accent` | #C45D3A | #C45D3A | Burnt orange / terracotta primary |
| `--accent-hover` | #A94E31 | #A94E31 | Accent hover state |
| `--accent-soft` | #F2E2D9 | #F2E2D9 | Soft accent background |
| `--success` | #47745A | #47745A | Success states |
| `--warning` | #A77535 | #A77535 | Warning states |
| `--danger` | #B34A43 | #B34A43 | Error states |

### Colour Rules Applied
- ✅ Blue removed as dominant colour
- ✅ No purple/pink gradients
- ✅ No neon colours
- ✅ No random gradients
- ✅ No glowing effects
- ✅ No unnecessary glassmorphism
- ✅ Burnt orange/terracotta as restrained primary accent
- ✅ Dark charcoal for strong typography
- ✅ Warm white and beige-grey surfaces
- ✅ Minimal colour variety

---

## 3. Tactile 3D-Inspired Design

### Applied Design Elements

| Element | Treatment |
|---|---|
| Layered panels | Raised surfaces with directional shadows |
| Realistic shadows | `0 1px 2px rgba(35,32,27,0.04)` + `0 8px 22px rgba(35,32,27,0.06)` |
| Subtle raised surfaces | `border: 1px solid var(--border)` + `border-radius: 12px` |
| Recessed inputs | Recessed search and input fields |
| Tactile buttons | `transform: translateY(0)` with hover elevation |
| Fine borders | 1px hairline borders in warm neutral |
| Surface highlights | Slight surface highlights on raised elements |
| Subtle hover elevation | `transform: translateY(-1px)` on hover |
| Controlled depth | Depth communicates hierarchy, not decoration |
| Delicate edge contrast | Borders provide subtle edge definition |

### 3D Restrictions Honored
- ❌ No giant 3D objects
- ❌ No random rotating cubes
- ❌ No floating decorative spheres
- ❌ No excessive perspective transformations
- ❌ No huge shadows
- ❌ No giant inflated buttons
- ❌ No cards rotating on hover
- ❌ No excessive rounded rectangles (max 12px radius)
- ❌ No too many nested cards
- ❌ No distracting animated backgrounds
- ❌ No overly glossy plastic surfaces

---

## 4. Typography

### Font Stack (System Fonts Only — No CDN)
```
--font-sans: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
```

### Typography Hierarchy
| Element | Size | Usage |
|---|---|---|
| Page titles | 20px–24px | Compact but clear |
| Section headings | 17px | Distinctive but not huge |
| Body text | 14px | Readable question body |
| Metadata | 11px–12px | Small uppercase where appropriate |
| Numerical data | 24px–28px | Tabular figures |
| Line height | 1.35–1.7 | Comfortable reading |

### Principles Applied
- Sentence case everywhere (no uppercase tracked labels)
- Hierarchy through size and colour, not weight (400–600 only)
- Tabular figures for numbers
- No external fonts from CDNs

---

## 5. Layout

### Main Navigation
- **Left sidebar**: 240px width, fixed, left position
- **Sections**: Dashboard, Subjects, JEE Practice, NEET Practice, Mock Tests, Question Bank, Custom Test, Revision, Analytics, Settings
- **Active state**: Clearly visible with restrained terracotta accent
- **Compact**: Navigation stays compact, no excessive icons
- **Icons**: Local SVG icons only (no emojis)

### Dashboard
- Prioritises: Questions available, Tests completed, Study activity, Subject performance, Recent attempts, Resume Test, Quick practice actions
- Uses actual saved data from localStorage
- No meaningless statistic cards
- No giant hero banners
- No decorative sections without purpose

### Subject Pages
- Physics, Chemistry, Biology, Mathematics
- Shows: Total questions, Class 11/12 counts, Chapter list, Chapter-wise availability, Progress, Practice actions
- Clean chapter list with compact tiles

### Question Bank
- Searchable table/list interface
- Search, Subject filter, Class filter, Chapter filter, Difficulty filter, Pagination
- Comfortable question reading

### Mock Tests Section
- Four main mock categories with actual test counts
- Each test entry displays exam and class clearly
- Professional examination library feel

### Test-Taking Screen
- Cleanest, most focused design
- Priority: Question, Options, Navigation, Timer, Question palette
- Minimal card decoration

### Responsive Design
| Breakpoint | Behaviour |
|---|---|
| Desktop (≥1280px) | Full sidebar, full content width |
| Tablet (768px–1279px) | Collapsed sidebar (64px), reduced padding |
| Mobile (<768px) | Collapsible sidebar, stacked grids, full-width buttons |

---

## 6. Accessibility

| Feature | Implementation |
|---|---|
| Keyboard navigation | All interactive elements keyboard accessible |
| Visible focus states | 2px focus ring on all focusable elements |
| High contrast | Warm neutral palette with sufficient contrast ratios |
| Proper labels | ARIA labels on all interactive elements |
| Accessible buttons | All buttons have clear text or aria-label |
| Reduced motion | `prefers-reduced-motion` respected |
| Readable font sizes | Minimum 11px for body text |

---

## 7. Files Modified

| File | Changes |
|---|---|
| `jee-practice-lab/css/tokens.css` | Complete rewrite — new warm neutral palette, tactile shadows, nested radii |
| `jee-practice-lab/css/layout.css` | Complete rewrite — layered sidebar, header, content grid, responsive breakpoints |
| `jee-practice-lab/css/components.css` | Complete rewrite — tactile buttons, cards, palette, tables, filters, forms, modals |
| `jee-practice-lab/css/base.css` | Updated button, input, checkbox styles to match new design system |
| `jee-practice-lab/index.html` | Added Mock Tests nav item, mock-tests.js script tag |

---

## 8. Files Not Modified (Intentional)

| File | Reason |
|---|---|
| All JS files | Functionality already verified and working; no UI logic changes needed |
| All question data files | Question data preserved exactly as-is |

---

## 9. Visual Design Principles

1. **Quiet chrome** — Navigation, buttons, and text use tinted neutrals and one accent. Nothing glows or competes with content.
2. **Tactile depth** — Layered panels, subtle directional shadows, raised buttons, recessed inputs.
3. **Text on calm space** — Headlines sit on quiet surfaces, short and specific, one primary and one secondary action.
4. **Real product, real material** — Previews look like the real app with plausible data.
5. **No decorative filler** — No glossy blobs, orbs, nebulas, floating cubes, glowing grids.
6. **One accent** — Burnt orange/terracotta used rarely, marks primary action only.
7. **Semantic colors only** — Green for good, red for error, toned down to sit inside palette.
8. **Quiet borders** — Hairlines, warm neutral tones.
9. **Depth from surface steps** — Not shadows for chrome; soft neutral shadows only for floating layers.

---

## 10. Visual Inspection Results (TEST J)

| Check | Result |
|---|---|
| Dashboard renders correctly | PASS |
| Four subject pages render correctly | PASS |
| Question Bank renders correctly | PASS |
| Custom Test renders correctly | PASS |
| Mock Tests renders correctly | PASS |
| Test runner renders correctly | PASS |
| Results render correctly | PASS |
| Revision renders correctly | PASS |
| Analytics renders correctly | PASS |
| No broken layout | PASS |
| No excessive blue | PASS |
| No overlapping text | PASS |
| No fake charts | PASS |
| No dead buttons | PASS |
| No broken active states | PASS |
| No unreadable question content | PASS |