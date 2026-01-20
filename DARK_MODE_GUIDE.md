# Dark Mode / Light Mode Toggle Guide

## Overview

The theme system respects system preferences by default, allows manual override, and provides smooth transitions between themes.

---

## 🎨 How It Works

### Theme Modes

The system supports three theme modes:

1. **System** (Default)
   - Respects OS/browser preference
   - Automatically switches when system preference changes
   - No manual override

2. **Light**
   - Forces light mode
   - Overrides system preference
   - Saved to localStorage

3. **Dark**
   - Forces dark mode
   - Overrides system preference
   - Saved to localStorage

### Priority Order

1. **Saved Preference** (localStorage) - Highest priority
2. **System Preference** - If no saved preference
3. **Default** - Dark mode (fallback)

---

## 🔄 Theme Switching Flow

### Initial Load

```
1. Component mounts
2. Check localStorage for saved theme
3. If found → Use saved theme
4. If not found → Check system preference
5. Apply theme to <html> element
6. Render page
```

### Manual Toggle

```
1. User clicks toggle button
2. Cycle: System → Light → Dark → System
3. Save to localStorage
4. Apply theme with smooth transition
5. Update UI
```

### System Preference Change

```
1. System preference changes (OS setting)
2. If theme mode is "system"
3. Automatically update to match system
4. Smooth transition
5. No localStorage change (still "system")
```

---

## 🎯 Toggle Button Location

### Position

**Fixed in top-right corner:**
- `position: fixed`
- `top: 1.5rem` (24px)
- `right: 1.5rem` (24px)
- `z-index: 50` (above most content)

### Visual Design

- **Glassmorphism style** - Translucent with backdrop blur
- **Icon + Label** - Shows current theme
- **Hover effect** - Slight lift and scale
- **Responsive** - Label hidden on mobile, shown on desktop

### States

| Theme | Icon | Label | Next Action |
|-------|------|-------|-------------|
| System | 🖥️ | System | Switch to Light |
| Light | ☀️ | Light | Switch to Dark |
| Dark | 🌙 | Dark | Switch to System |

---

## 💾 LocalStorage Persistence

### Storage Key

```javascript
localStorage.getItem('theme')  // Returns: 'system' | 'light' | 'dark'
```

### Behavior

- **Saves immediately** when theme changes
- **Persists across** page reloads
- **Persists across** browser sessions
- **Cleared** only when user clears browser data

### Example

```javascript
// User switches to light mode
localStorage.setItem('theme', 'light');

// Page reloads
const saved = localStorage.getItem('theme'); // 'light'
// Light mode is applied
```

---

## 🎬 Smooth Transitions

### Implementation

1. **CSS Transitions**
   - All color properties transition smoothly
   - Duration: 300ms
   - Easing: Custom cubic-bezier

2. **Transition Class**
   - `.theme-transitioning` class added during switch
   - Removed after 300ms
   - Ensures all elements transition together

3. **Reduced Motion**
   - Respects `prefers-reduced-motion`
   - Instant transitions for reduced motion users

### What Transitions

- Background colors
- Text colors
- Border colors
- Box shadows
- Glass panel opacity

---

## 🔧 Usage Examples

### Get Current Theme

```typescript
import { useDarkMode } from './components/DarkModeProvider';

function MyComponent() {
  const { theme, isDark } = useDarkMode();
  
  // theme: 'system' | 'light' | 'dark'
  // isDark: boolean (computed state)
  
  return <div>Current theme: {theme}</div>;
}
```

### Set Theme Programmatically

```typescript
const { setTheme } = useDarkMode();

// Set to light mode
setTheme('light');

// Set to dark mode
setTheme('dark');

// Set to system (respects OS preference)
setTheme('system');
```

### Toggle Theme

```typescript
const { toggleTheme } = useDarkMode();

// Cycles: system → light → dark → system
toggleTheme();
```

---

## 📱 Responsive Behavior

### Desktop

- **Full button** - Icon + Label visible
- **Hover tooltip** - Shows next action
- **Larger hit area** - Easier to click

### Mobile

- **Icon only** - Label hidden to save space
- **Touch optimized** - Larger tap target
- **Tooltip on long press** - Shows theme info

---

## ♿ Accessibility

### Keyboard Navigation

- ✅ Fully keyboard accessible
- ✅ Focus indicator visible
- ✅ Enter/Space to activate

### Screen Readers

- ✅ `aria-label` describes current state
- ✅ `title` attribute for tooltip
- ✅ Announces theme changes

### Reduced Motion

- ✅ Respects `prefers-reduced-motion`
- ✅ Instant transitions when preferred
- ✅ No animation for reduced motion users

---

## 🎨 Visual States

### System Mode

- Icon: 🖥️
- Shows "System" label
- Automatically follows OS preference
- Updates when OS preference changes

### Light Mode

- Icon: ☀️
- Shows "Light" label
- Forces light theme
- Overrides system preference

### Dark Mode

- Icon: 🌙
- Shows "Dark" label
- Forces dark theme
- Overrides system preference

---

## 🔍 System Preference Detection

### How It Works

```typescript
// Check system preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Listen for changes
const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
mediaQuery.addEventListener('change', (e) => {
  // e.matches = true if dark, false if light
});
```

### Browser Support

- ✅ Chrome 76+
- ✅ Firefox 67+
- ✅ Safari 12.1+
- ✅ Edge 79+

---

## 🐛 Troubleshooting

### Theme Not Persisting

**Problem:** Theme resets on page reload

**Solution:**
- Check browser localStorage is enabled
- Check for localStorage errors in console
- Verify `localStorage.setItem('theme', ...)` is called

### Flash of Wrong Theme

**Problem:** Wrong theme shows briefly on load

**Solution:**
- Already handled by `mounted` state
- Theme applied before render
- No flash should occur

### System Preference Not Updating

**Problem:** Theme doesn't change when OS preference changes

**Solution:**
- Only updates if theme mode is "system"
- Check `theme === 'system'`
- Verify media query listener is active

---

## 📊 Code Structure

### DarkModeProvider

**Location:** `app/components/DarkModeProvider.tsx`

**Responsibilities:**
- Manages theme state
- Detects system preference
- Handles localStorage
- Applies theme to document
- Listens for system changes

### DarkModeToggle

**Location:** `app/components/DarkModeToggle.tsx`

**Responsibilities:**
- Renders toggle button
- Shows current theme
- Handles user interaction
- Provides visual feedback

---

## 🎯 Best Practices

### 1. Always Check `mounted`

```typescript
if (!mounted) {
  return null; // Prevent hydration mismatch
}
```

### 2. Use `isDark` for Conditional Rendering

```typescript
// ✅ Good
{isDark ? <DarkIcon /> : <LightIcon />}

// ❌ Bad (doesn't account for system mode)
{theme === 'dark' ? <DarkIcon /> : <LightIcon />}
```

### 3. Respect Reduced Motion

```typescript
const shouldReduceMotion = useReducedMotion();
transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
```

---

## 📝 Summary

### Features

- ✅ Respects system preference by default
- ✅ Manual toggle available
- ✅ Smooth transitions (300ms)
- ✅ Persists in localStorage
- ✅ Accessible and responsive
- ✅ Updates when system preference changes

### Toggle Location

**Top-right corner** - Fixed position, always visible

### Theme Flow

1. Check localStorage
2. If empty, use system preference
3. User can manually override
4. Preference saved automatically
5. Smooth transition on change

---

**The theme system is fully functional and user-friendly!** 🌙☀️
