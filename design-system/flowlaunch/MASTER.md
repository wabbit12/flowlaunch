# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** FlowLaunch
**Generated:** 2026-08-10
**Category:** SaaS / AI Funnel Builder
**Pattern:** Hero-centric + Social Proof
**Style:** Minimal & Direct (with atmospheric photography)
**Design Dials:** Variance 5/10 | Motion 7/10 | Density 4/10

---

## Override Notes

Palette overridden from default "brand blue + creator purple" to **ink + teal + ember CTA** to avoid purple/indigo AI-default clustering while keeping SaaS trust cues from UI UX Pro Max "SaaS (General)" recommendations.

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary (Ink) | `#0B1220` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary (Teal) | `#0F766E` | `--color-secondary` |
| Accent/CTA (Ember) | `#EA580C` | `--color-accent` |
| Background | `#F3F6F9` | `--color-background` |
| Surface | `#FFFFFF` | `--color-surface` |
| Foreground | `#0B1220` | `--color-foreground` |
| Muted | `#E8EEF4` | `--color-muted` |
| Muted Foreground | `#5B6B7C` | `--color-muted-fg` |
| Border | `#D5DEE8` | `--color-border` |
| Ring | `#0F766E` | `--color-ring` |

### Typography

- **Heading Font:** Space Grotesk
- **Body Font:** DM Sans
- **Mood:** tech, startup, modern, decisive
- **Google Fonts:** [Space Grotesk + DM Sans](https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Space+Grotesk:wght@400;500;600;700&display=swap)

### Signature

Full-bleed hero with **FlowLaunch** as the dominant brand signal, one promise headline, one supporting sentence, one CTA group, and an edge-to-edge workspace photograph — no inset cards or floating badges on the hero media.

### Section Order

1. Hero
2. Social proof / logos
3. Product capabilities
4. How it works
5. Testimonials
6. Pricing
7. FAQ
8. Closing CTA
9. Footer

### Effects

- Subtle hover (150–250ms)
- Hero entrance + scroll reveals (respect `prefers-reduced-motion`)
- Smooth scroll for in-page anchors
- No emoji icons — SVG only

### Avoid

- Purple / indigo gradients
- Hero overlay stickers / floating badges
- Cards in the hero
- Portfolio / "fictional product" disclaimers in customer-facing copy
