# Design System Documentation

## Overview

This design system implements a **dark-first, glassmorphism** aesthetic inspired by Apple's liquid glass design language. The system features colorful but muted accents, translucent panels with backdrop blur, and smooth, jank-free animations.

---

## 🎨 Color System

### Base Colors (Dark Mode - Default)

The design system defaults to dark mode with rich, deep backgrounds and colorful accents.

#### Background Colors
- `--background`: `#0a0a12` - Main background (deep navy)
- `--background-elevated`: `#12121a` - Elevated surfaces
- `--background-hover`: `#1a1a24` - Hover states

#### Text Colors
- `--foreground`: `#f0f0f5` - Primary text (high contrast)
- `--foreground-muted`: `#a0a0b0` - Secondary text
- `--foreground-subtle`: `#707080` - Tertiary text

#### Glass Panel Colors
- `--glass-bg`: `rgba(255, 255, 255, 0.05)` - Translucent background
- `--glass-border`: `rgba(255, 255, 255, 0.1)` - Subtle borders
- `--glass-hover`: `rgba(255, 255, 255, 0.08)` - Hover state

#### Accent Colors (Colorful but not neon)
- `--accent-blue`: `#5b8def` - Primary accent
- `--accent-purple`: `#9b7ed8` - Secondary accent
- `--accent-pink`: `#d87eb8` - Tertiary accent
- `--accent-cyan`: `#5bd8ef` - Highlight accent
- `--accent-green`: `#7ed89b` - Success accent
- `--accent-orange`: `#ef9b5b` - Warning accent

#### Gradient Colors
- `--gradient-start`: `#1a1a2e`
- `--gradient-mid`: `#16213e`
- `--gradient-end`: `#0f3460`

### Light Mode (Optional)

Light mode uses softer, pastel versions of the dark mode colors. The system defaults to dark mode, and users can toggle to light mode if desired.

---

## 📝 Typography

### Font Families
- **Sans-serif**: Geist Sans (primary)
- **Monospace**: Geist Mono (for code)

### Type Scale

| Size | Value | Usage |
|------|-------|-------|
| xs | 0.75rem (12px) | Small labels, captions |
| sm | 0.875rem (14px) | Secondary text |
| base | 1rem (16px) | Body text (default) |
| lg | 1.125rem (18px) | Large body text |
| xl | 1.25rem (20px) | Small headings |
| 2xl | 1.5rem (24px) | Section headings |
| 3xl | 1.875rem (30px) | Page headings |
| 4xl | 2.25rem (36px) | Hero subheadings |
| 5xl | 3rem (48px) | Hero titles |
| 6xl | 3.75rem (60px) | Large hero titles |
| 7xl | 4.5rem (72px) | Extra large titles |

### Line Heights
- **Tight**: 1.25 - Headings
- **Snug**: 1.375 - Subheadings
- **Normal**: 1.5 - Default
- **Relaxed**: 1.625 - Body text
- **Loose**: 2 - Spacious text

### Letter Spacing
- **Tighter**: -0.05em
- **Tight**: -0.025em
- **Normal**: 0 (default)
- **Wide**: 0.025em
- **Wider**: 0.05em
- **Widest**: 0.1em

---

## 🪟 Glassmorphism Components

### GlassPanel Component

A reusable component that creates glassmorphism effects with backdrop blur and translucency.

#### Props

```typescript
interface GlassPanelProps {
  children: ReactNode;
  variant?: 'default' | 'elevated' | 'subtle';
  hoverable?: boolean;
  accent?: 'blue' | 'purple' | 'pink' | 'cyan' | 'green' | 'orange' | 'none';
  className?: string;
}
```

#### Variants

- **default**: Standard glass effect with medium shadow
- **elevated**: More prominent with stronger shadow (for important content)
- **subtle**: Lighter glass effect (for secondary content)

#### Usage

```tsx
<GlassPanel variant="elevated" accent="blue" hoverable className="p-8">
  Your content here
</GlassPanel>
```

#### CSS Classes

You can also use the `.glass` and `.glass-hover` utility classes directly:

```tsx
<div className="glass glass-hover p-6 rounded-2xl">
  Content with glass effect
</div>
```

---

## 🎬 Animations

### Page Transitions

The `PageTransition` component provides smooth page transitions.

#### Variants

- **fade**: Simple fade in/out
- **slide**: Slide up with fade (default)
- **scale**: Scale up with fade

#### Usage

```tsx
<PageTransition variant="slide">
  <YourPageContent />
</PageTransition>
```

### Animation Principles

1. **Duration**: 200-400ms for most animations
2. **Easing**: Custom cubic-bezier `[0.4, 0, 0.2, 1]` for smooth motion
3. **Stagger**: 0.1s delay between sequential items
4. **No Jank**: All animations use `transform` and `opacity` for GPU acceleration

---

## 🎯 Usage Guidelines

### When to Use Glass Panels

- **Cards**: Feature cards, content cards
- **Modals**: Overlays, dialogs
- **Navigation**: Sidebars, menus
- **Hero Sections**: Prominent content areas

### When to Use Accent Colors

- **Primary Actions**: Use `accent-blue`
- **Secondary Actions**: Use `accent-purple`
- **Highlights**: Use `accent-cyan`
- **Success States**: Use `accent-green`
- **Warnings**: Use `accent-orange`
- **Special Content**: Use `accent-pink`

### Color Accessibility

All text colors meet WCAG AA contrast requirements:
- Primary text on background: 15:1 contrast ratio
- Muted text on background: 4.5:1 contrast ratio
- Accent colors are visible but not overwhelming

---

## 🔧 Implementation Details

### CSS Variables

All colors are defined as CSS variables in `globals.css`, making it easy to:
- Update colors globally
- Create theme variations
- Support light/dark mode switching

### Tailwind Integration

The design system integrates with Tailwind CSS v4 using the `@theme inline` directive. Custom colors are available as Tailwind utilities:

- `bg-accent-blue`
- `text-foreground-muted`
- `border-glass-border`
- etc.

### Dark Mode Implementation

- **Default**: Dark mode (no class needed)
- **Light Mode**: Add `light` class to `<html>` element
- **Toggle**: Use `DarkModeProvider` and `DarkModeToggle` components

---

## 📚 Component Examples

### Basic Glass Panel

```tsx
<GlassPanel className="p-6">
  <h2>Title</h2>
  <p>Content goes here</p>
</GlassPanel>
```

### Glass Panel with Accent

```tsx
<GlassPanel variant="elevated" accent="purple" hoverable className="p-8">
  <h3>Featured Content</h3>
  <p>This panel has a purple accent border and shadow.</p>
</GlassPanel>
```

### Animated Glass Panel

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  <GlassPanel hoverable className="p-6">
    Content that fades in
  </GlassPanel>
</motion.div>
```

---

## 🎨 Design Tokens Reference

### Spacing
- Uses Tailwind's default spacing scale (4px base unit)

### Border Radius
- Small: `rounded-lg` (8px)
- Medium: `rounded-xl` (12px)
- Large: `rounded-2xl` (16px) - Default for glass panels

### Shadows
- Small: `shadow-sm`
- Medium: `shadow-lg` - Default for glass panels
- Large: `shadow-2xl` - For elevated panels

### Blur
- Glass panels use `backdrop-filter: blur(20px)`
- Saturation boost: `saturate(180%)` for richer colors

---

## 🚀 Best Practices

1. **Consistency**: Use the same glass panel variants for similar content
2. **Hierarchy**: Use `elevated` variant for important content
3. **Accessibility**: Always ensure sufficient contrast
4. **Performance**: Use `transform` and `opacity` for animations
5. **Responsiveness**: Test glass effects on mobile devices

---

## 🔄 Migration Notes

### From Previous Design

If migrating from the previous design:

1. Replace `bg-white dark:bg-gray-800` with `GlassPanel` component
2. Replace `text-gray-600 dark:text-gray-300` with `text-foreground-muted`
3. Update dark mode logic: now uses `light` class instead of `dark` class
4. Use accent colors instead of generic colors
5. Apply glass effects to cards and panels

---

## 📖 Further Reading

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [Glassmorphism Design Guide](https://uxdesign.cc/glassmorphism-in-user-interfaces-1f39bb1308c9)
