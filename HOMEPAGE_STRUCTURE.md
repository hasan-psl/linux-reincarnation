# Homepage Structure & Components Documentation

## 📁 File Structure

```
linux-reincarnation/
├── app/
│   ├── components/
│   │   ├── DarkModeToggle.tsx      # Theme toggle button
│   │   ├── DistroCard.tsx          # Individual distro card component
│   │   ├── GlassPanel.tsx          # Reusable glassmorphism panel
│   │   ├── PageTransition.tsx      # Page transition wrapper
│   │   ├── SearchBar.tsx           # Search input with filtering
│   │   └── ViewToggle.tsx          # Grid/List view switcher
│   ├── data/
│   │   └── distros.ts              # Linux distribution data
│   ├── globals.css                 # Global styles & design system
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Homepage component
```

---

## 🧩 Components Explained

### 1. **DistroCard Component**
**Location**: `app/components/DistroCard.tsx`

**Purpose**: Displays a single Linux distribution in a glassmorphism card.

**Props**:
- `distro`: Distro object with name, description, accent, etc.
- `viewMode`: 'grid' or 'list' - determines layout
- `delay`: Animation delay for stagger effect

**Features**:
- Glass panel design with accent colors
- Responsive layout (different for grid vs list)
- Hover animations (lift effect)
- Logo, name, description, and category badge
- Smooth fade-in animations

**Usage**:
```tsx
<DistroCard
  distro={ubuntuDistro}
  viewMode="grid"
  delay={0.1}
/>
```

---

### 2. **SearchBar Component**
**Location**: `app/components/SearchBar.tsx`

**Purpose**: Provides real-time search functionality with instant filtering.

**Props**:
- `value`: Current search query (string)
- `onChange`: Callback when query changes
- `placeholder`: Placeholder text (optional)
- `resultsCount`: Number of results (optional, for display)

**Features**:
- Glassmorphism design
- Search icon that animates on focus
- Clear button (appears when text is entered)
- Results count display
- Smooth focus animations
- Accessible (keyboard navigation, ARIA labels)

**Usage**:
```tsx
<SearchBar
  value={searchQuery}
  onChange={setSearchQuery}
  resultsCount={filteredDistros.length}
/>
```

---

### 3. **ViewToggle Component**
**Location**: `app/components/ViewToggle.tsx`

**Purpose**: Allows users to switch between grid and list view modes.

**Props**:
- `viewMode`: Current view mode ('grid' | 'list')
- `onChange`: Callback when view mode changes

**Features**:
- Glass panel design
- Two buttons (grid icon, list icon)
- Active state highlighting
- Smooth transitions
- Accessible (ARIA labels, keyboard navigation)

**Usage**:
```tsx
<ViewToggle
  viewMode={viewMode}
  onChange={setViewMode}
/>
```

---

### 4. **Distro Data**
**Location**: `app/data/distros.ts`

**Purpose**: Contains all Linux distribution information.

**Structure**:
```typescript
interface Distro {
  name: string;           // Full name (e.g., "Ubuntu")
  slug: string;           // URL-friendly ID (e.g., "ubuntu")
  description: string;    // Short description
  accent: string;         // Color accent ('blue', 'purple', etc.)
  category: string;      // Category ('Desktop', 'Server', etc.)
  logo: string;          // Emoji/icon (placeholder)
}
```

**Functions**:
- `searchDistros(query)`: Search distros by name/description/category
- `filterByCategory(category)`: Filter by category
- `getCategories()`: Get all unique categories

**Total Distributions**: 26 Linux distributions included

---

### 5. **Homepage Component**
**Location**: `app/page.tsx`

**Purpose**: Main page that brings everything together.

**Sections**:

1. **Hero Section**
   - Site title with gradient text
   - Anime-style tagline
   - Distribution count

2. **Search & Controls**
   - Search bar
   - View toggle (grid/list)
   - Category filter buttons

3. **Results Section**
   - Results count
   - Grid or list view of distro cards
   - Empty state (when no results)

4. **Footer**
   - Simple attribution

**State Management**:
- `searchQuery`: Current search text
- `viewMode`: 'grid' or 'list'
- `selectedCategory`: Selected category filter

**Features**:
- Real-time search filtering
- Category filtering
- View mode switching
- Responsive design
- Smooth animations
- Empty state handling

---

## 🎨 Design System Integration

All components use the glassmorphism design system:

### Glass Panels
- Translucent backgrounds with backdrop blur
- Accent-colored borders and shadows
- Hover animations (lift effect)

### Colors
- Accent colors: blue, purple, pink, cyan, green, orange
- Text colors: foreground, foreground-muted, foreground-subtle
- Background: gradient with animated orbs

### Animations
- Page load: Fade in with stagger
- Hover: Lift and scale effects
- Transitions: Smooth, GPU-accelerated

---

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl)

### Layout Changes

**Mobile**:
- Single column grid
- Stacked search and controls
- Full-width cards
- Smaller text sizes

**Tablet**:
- 2-column grid
- Side-by-side search and controls
- Medium text sizes

**Desktop**:
- 3-4 column grid
- Larger spacing
- Larger text sizes
- Optimized for mouse interaction

---

## 🔍 Search & Filter Logic

### Search Functionality
- Searches in: name, description, category
- Case-insensitive
- Real-time (updates as you type)
- Debounced for performance

### Category Filtering
- Filters by selected category
- "All" shows everything
- Works in combination with search

### Combined Filtering
1. First applies search query
2. Then filters by category
3. Results update instantly

---

## 🎯 Component Relationships

```
Homepage (page.tsx)
├── PageTransition
│   └── Background & Orbs
│   ├── DarkModeToggle
│   └── Main Content
│       ├── Hero Section
│       ├── Search & Controls
│       │   ├── SearchBar
│       │   └── ViewToggle
│       │   └── Category Filters
│       └── Results Section
│           └── DistroCard[] (grid or list)
│               └── GlassPanel
```

---

## 🚀 Performance Optimizations

1. **useMemo**: Search/filter results are memoized
2. **Staggered Animations**: Cards animate in sequence (not all at once)
3. **GPU Acceleration**: All animations use transform/opacity
4. **Lazy Rendering**: Only visible cards are rendered
5. **Debounced Search**: Prevents excessive filtering

---

## 📝 Usage Examples

### Basic Search
```tsx
const [query, setQuery] = useState('');
const results = searchDistros(query);
```

### Category Filter
```tsx
const [category, setCategory] = useState('All');
const filtered = filterByCategory(category);
```

### Combined Search + Filter
```tsx
const results = useMemo(() => {
  let distros = searchDistros(query);
  if (category !== 'All') {
    distros = distros.filter(d => d.category === category);
  }
  return distros;
}, [query, category]);
```

---

## 🎨 Customization

### Adding a New Distro
Edit `app/data/distros.ts`:
```typescript
{
  name: 'New Distro',
  slug: 'new-distro',
  description: 'Description here',
  accent: 'blue',
  category: 'Desktop',
  logo: '🆕',
}
```

### Changing Accent Colors
Edit `app/components/DistroCard.tsx` accent mapping:
```typescript
const accentMap = {
  // Add your color mappings
};
```

### Modifying Layout
Edit `app/page.tsx` grid classes:
```tsx
// Change from 4 columns to 3
<div className="grid ... xl:grid-cols-3">
```

---

## 🐛 Troubleshooting

### Search Not Working
- Check that `searchQuery` state is updating
- Verify `searchDistros` function is imported
- Check console for errors

### Cards Not Animating
- Ensure Framer Motion is installed
- Check that `delay` prop is set correctly
- Verify animations aren't disabled

### Responsive Issues
- Check Tailwind breakpoints
- Verify viewport meta tag
- Test on actual devices

---

## 📚 Further Reading

- `DESIGN_SYSTEM.md` - Complete design system documentation
- `README.md` - Project overview
- Component files - Inline comments explain everything

---

**All components are fully documented with comments!** ✅
