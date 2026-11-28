# CybiconZ — Design System
## Single source of truth. Never change without updating this file.

---

## Colors (Bright Light-Mode-First + Vibrant Multi-Stop Gradients)

### Light Surface Levels
- **bg-page:** `#F8FAFC` — crisp luminous porcelain base
- **bg-card:** `#FFFFFF` — pure white elevated cards with soft layered shadows
- **bg-soft-indigo:** `#F5F7FF` — cool aurora tint for alternating sections
- **bg-soft-warm:** `#FFFBF7` — warm peach-cream tint for alternating sections

### High-Contrast Dark Ink
- **ink-primary:** `#0F172A` — crisp deep slate navy headlines & primary copy
- **ink-secondary:** `#475569` — balanced slate body copy
- **ink-subtle:** `#64748B` — monospace eyebrows, metadata & timestamps

### Multi-Stop Brand Gradients
- **Primary Brand Gradient:** `linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #0EA5E9 100%)`
- **Warm Energy Gradient:** `linear-gradient(135deg, #F97316 0%, #EC4899 52%, #6366F1 100%)`
- **Emerald Growth Gradient:** `linear-gradient(135deg, #059669 0%, #06B6D4 100%)`

---

## Typography
- **Headlines (`font-display`):** Bricolage Grotesque (400, 700, 800)
- **Body (`font-sans`):** Plus Jakarta Sans (400, 500, 600, 700)
- **Labels (`font-mono`):** DM Mono (400)

---

## Shape & Motion
- **Cards:** `rounded-[20px]` (max 20px), `border border-slate-200/90`, soft indigo-tinted hover lift
- **Buttons:** `rounded-[10px]` to `rounded-[12px]` (never more on buttons), gradient primary + crisp white secondary
- **Animations:** `whileInView` with `once: true` on static sections, immediate `animate` on interactive filterable lists
