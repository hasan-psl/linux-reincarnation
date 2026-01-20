# Dark Mode Toggle - UI Location Guide

## 📍 Toggle Button Location

### Position

The dark mode toggle button is located in the **top-right corner** of every page.

```
┌─────────────────────────────────────────┐
│                                         │
│                    [🌙 Dark]  ← Toggle │
│                                         │
│                                         │
│         Page Content                    │
│                                         │
└─────────────────────────────────────────┘
```

### Exact Coordinates

- **Position:** `fixed`
- **Top:** `1.5rem` (24px from top)
- **Right:** `1.5rem` (24px from right)
- **Z-Index:** `50` (above most content)

### CSS Implementation

```css
position: fixed;
top: 1.5rem;      /* 24px */
right: 1.5rem;    /* 24px */
z-index: 50;      /* Above content */
```

---

## 🎨 Visual Design

### Button Appearance

**Glassmorphism Style:**
- Translucent background with backdrop blur
- Subtle border
- Soft shadow
- Rounded full (circular)

**Size:**
- Padding: `0.75rem` (12px)
- Icon: `1.5rem` (24px)
- Label: `0.875rem` (14px) - Hidden on mobile

**States:**

| State | Appearance |
|-------|------------|
| **Default** | Glass panel with icon + label |
| **Hover** | Slight lift, scale up, label brightens |
| **Active** | Scale down (tap feedback) |
| **Focus** | Blue ring around button |

---

## 📱 Responsive Behavior

### Desktop (≥ 640px)

```
┌─────────────────────────────────────┐
│                                    [🌙 Dark] │
│                                         │
│         Full Content Area               │
│                                         │
└─────────────────────────────────────────┘
```

**Features:**
- ✅ Icon visible
- ✅ Label visible ("System", "Light", or "Dark")
- ✅ Hover tooltip
- ✅ Larger hit area

### Mobile (< 640px)

```
┌─────────────────────────────┐
│                        [🌙] │
│                             │
│    Content Area             │
│                             │
└─────────────────────────────┘
```

**Features:**
- ✅ Icon only (label hidden)
- ✅ Touch-optimized size
- ✅ Tooltip on hover (if supported)
- ✅ Same functionality

---

## 🎯 Theme States

### System Mode (Default)

**Icon:** 🖥️  
**Label:** "System"  
**Behavior:** Follows OS preference

```
[🖥️ System]
```

### Light Mode

**Icon:** ☀️  
**Label:** "Light"  
**Behavior:** Forces light theme

```
[☀️ Light]
```

### Dark Mode

**Icon:** 🌙  
**Label:** "Dark"  
**Behavior:** Forces dark theme

```
[🌙 Dark]
```

---

## 🔄 Interaction Flow

### Click Behavior

1. **First Click** (System → Light)
   - Icon changes: 🖥️ → ☀️
   - Label changes: "System" → "Light"
   - Theme switches to light
   - Smooth 300ms transition

2. **Second Click** (Light → Dark)
   - Icon changes: ☀️ → 🌙
   - Label changes: "Light" → "Dark"
   - Theme switches to dark
   - Smooth 300ms transition

3. **Third Click** (Dark → System)
   - Icon changes: 🌙 → 🖥️
   - Label changes: "Dark" → "System"
   - Theme switches to system preference
   - Smooth 300ms transition

### Hover Behavior

- **Scale up:** `scale: 1.05`
- **Lift:** `y: -2px`
- **Label brightens:** Opacity increases
- **Icon rotates:** Slight rotation (15°)

---

## 🎨 Visual Examples

### Desktop View

```
┌────────────────────────────────────────────────────┐
│                                                     │
│  [Logo]  Navigation                    [🌙 Dark]  │
│                                                     │
│  ────────────────────────────────────────────────  │
│                                                     │
│  Hero Section                                       │
│  Content Area                                       │
│                                                     │
└────────────────────────────────────────────────────┘
```

### Mobile View

```
┌──────────────────────┐
│              [🌙]    │
│                      │
│  Hero Section        │
│  Content Area        │
│                      │
└──────────────────────┘
```

---

## ♿ Accessibility

### Keyboard Navigation

- **Tab** - Focus the button
- **Enter/Space** - Toggle theme
- **Focus indicator** - Blue ring visible

### Screen Reader

- **aria-label:** "Current theme: Dark. Switch to System"
- **title:** "Dark mode - Click to switch"
- **Announces:** Theme changes

### Visual Indicators

- ✅ Icon clearly shows current theme
- ✅ Label text confirms state
- ✅ Hover state provides feedback
- ✅ Focus ring for keyboard users

---

## 🔧 Customization

### Change Position

Edit `app/components/DarkModeToggle.tsx`:

```typescript
className="
  fixed top-6 right-6  // Change these values
  ...
"
```

**Examples:**
- `top-4 left-4` - Top-left corner
- `bottom-6 right-6` - Bottom-right corner
- `top-1/2 right-6` - Middle-right

### Change Size

```typescript
p-3        // Padding (change to p-2 or p-4)
text-xl    // Icon size (change to text-lg or text-2xl)
text-sm    // Label size (change to text-xs or text-base)
```

### Change Style

```typescript
// Change from glass to solid
className="
  bg-white dark:bg-gray-800  // Solid background
  rounded-full
  ...
"
```

---

## 📊 Component Structure

```
DarkModeToggle
└── ToggleButton
    ├── Icon (🖥️/☀️/🌙)
    ├── Label (System/Light/Dark)
    └── Tooltip (mobile)
```

---

## 🎯 Best Practices

### 1. Always Visible

- Fixed position ensures it's always accessible
- High z-index keeps it above content
- Never hidden or obscured

### 2. Clear Indication

- Icon + Label make state obvious
- Different icons for each state
- Hover provides additional feedback

### 3. Easy to Access

- Large enough to click/tap easily
- Positioned in standard location (top-right)
- Keyboard accessible

---

## 🐛 Troubleshooting

### Toggle Not Visible

**Check:**
- Z-index conflicts
- Parent element overflow
- CSS conflicts

**Solution:**
```css
.dark-mode-toggle {
  z-index: 9999 !important;
  position: fixed !important;
}
```

### Toggle Not Working

**Check:**
- DarkModeProvider is wrapping the app
- No JavaScript errors in console
- localStorage is enabled

**Solution:**
- Verify provider in `layout.tsx`
- Check browser console for errors
- Test in incognito mode

### Theme Not Persisting

**Check:**
- localStorage permissions
- Browser settings
- Private/incognito mode

**Solution:**
- Check browser localStorage settings
- Verify `localStorage.setItem` is called
- Test in normal (not private) mode

---

## 📝 Summary

### Location

**Top-right corner** - Fixed position, always visible

### Appearance

- Glassmorphism design
- Icon + Label (desktop)
- Icon only (mobile)
- Smooth animations

### Functionality

- Respects system preference (default)
- Manual toggle available
- Smooth transitions
- Persists in localStorage

---

**The toggle is always accessible in the top-right corner!** 🎯
