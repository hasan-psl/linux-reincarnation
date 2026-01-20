# Data Flow Example: JSON → Homepage

This document shows exactly how data flows from the JSON file to the homepage display.

---

## 📊 Data Flow Diagram

```
distributions.json
    ↓
distributions.ts (getDistributions, searchDistributions, etc.)
    ↓
page.tsx (Homepage Component)
    ↓
DistroCard Component
    ↓
User's Browser
```

---

## 🔄 Step-by-Step Flow

### Step 1: JSON Data File

**File**: `app/data/distributions.json`

```json
{
  "distributions": [
    {
      "slug": "ubuntu",
      "name": "Ubuntu",
      "logoUrl": "https://assets.ubuntu.com/v1/29985a98-ubuntu-logo32.png",
      "backgroundImageUrl": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920",
      "colors": {
        "primary": "#E95420",
        "secondary": "#77216F"
      },
      "description": "The world's most popular Linux distribution...",
      "strengths": ["Excellent hardware support", "Large software repository"],
      "weaknesses": ["Can be resource-heavy"],
      "targetUsers": ["Beginners", "Developers"],
      "baseDistro": "Debian",
      "category": "Desktop",
      "releaseModel": "Fixed",
      "packageManager": "apt"
    }
  ]
}
```

---

### Step 2: Data Access Layer

**File**: `app/data/distributions.ts`

```typescript
// Import JSON data
import distributionsData from './distributions.json';

// Get all distributions
export function getDistributions(): LinuxDistribution[] {
  return data.distributions;  // Returns array of distributions
}

// Search distributions
export function searchDistributions(query: string): LinuxDistribution[] {
  // Filters based on query
  return data.distributions.filter(distro => 
    distro.name.toLowerCase().includes(query.toLowerCase()) ||
    distro.description.toLowerCase().includes(query.toLowerCase())
    // ... more search criteria
  );
}
```

---

### Step 3: Homepage Component

**File**: `app/page.tsx`

```typescript
// 1. Import data functions
import { 
  getDistributions, 
  searchDistributions, 
  getCategories 
} from './data/distributions';

export default function Home() {
  // 2. State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // 3. Load all distributions (memoized)
  const allDistributions = useMemo(() => getDistributions(), []);
  
  // 4. Filter and search (memoized)
  const filteredDistros = useMemo(() => {
    let results = searchDistributions(searchQuery);
    
    if (selectedCategory !== 'All') {
      results = filterByCategory(selectedCategory);
    }
    
    return results;
  }, [searchQuery, selectedCategory]);

  // 5. Render
  return (
    <div>
      {/* Search bar */}
      <SearchBar 
        value={searchQuery} 
        onChange={setSearchQuery} 
      />
      
      {/* Distribution cards */}
      {filteredDistros.map((distro, index) => (
        <DistroCard
          key={distro.slug}
          distro={distro}  // ← Passes full distribution object
          viewMode="grid"
          delay={index * 0.05}
        />
      ))}
    </div>
  );
}
```

---

### Step 4: DistroCard Component

**File**: `app/components/DistroCard.tsx`

```typescript
interface DistroCardProps {
  distro: LinuxDistribution;  // ← Receives full distribution object
  viewMode?: 'grid' | 'list';
  delay?: number;
}

export function DistroCard({ distro, viewMode = 'grid' }: DistroCardProps) {
  // Extract data from distro object
  const { 
    name,           // "Ubuntu"
    logoUrl,         // "https://assets.ubuntu.com/..."
    backgroundImageUrl, // "https://images.unsplash.com/..."
    colors,          // { primary: "#E95420", secondary: "#77216F" }
    description,     // "The world's most popular..."
    category,        // "Desktop"
    baseDistro,      // "Debian"
    targetUsers      // ["Beginners", "Developers"]
  } = distro;

  // Map primary color to accent
  const accent = getAccentFromColor(colors.primary);

  return (
    <GlassPanel accent={accent}>
      {/* Logo */}
      <Image src={logoUrl} alt={`${name} logo`} />
      
      {/* Name */}
      <h3>{name}</h3>
      
      {/* Category */}
      <span>{category}</span>
      
      {/* Description */}
      <p>{description}</p>
      
      {/* Base Distro */}
      {baseDistro && <span>Based on {baseDistro}</span>}
      
      {/* Target Users */}
      {targetUsers.map(user => (
        <span key={user}>{user}</span>
      ))}
    </GlassPanel>
  );
}
```

---

## 💡 Real Example: Ubuntu

### JSON Data
```json
{
  "slug": "ubuntu",
  "name": "Ubuntu",
  "logoUrl": "https://assets.ubuntu.com/v1/29985a98-ubuntu-logo32.png",
  "colors": { "primary": "#E95420", "secondary": "#77216F" },
  "description": "The world's most popular Linux distribution...",
  "targetUsers": ["Beginners", "Developers"]
}
```

### In Homepage
```typescript
// User searches for "ubuntu"
const results = searchDistributions("ubuntu");
// Returns: [{ slug: "ubuntu", name: "Ubuntu", ... }]

// Rendered as:
<DistroCard distro={ubuntuObject} />
```

### In DistroCard
```typescript
// Component receives:
distro = {
  name: "Ubuntu",
  logoUrl: "https://assets.ubuntu.com/...",
  colors: { primary: "#E95420" },
  // ...
}

// Displays:
- Logo image from logoUrl
- "Ubuntu" as heading
- Orange accent (from primary color)
- Description text
- "Beginners" and "Developers" badges
```

---

## 🔍 Search Example

### User Types: "developer"

1. **Homepage** calls `searchDistributions("developer")`
2. **distributions.ts** filters:
   ```typescript
   distro.name.includes("developer") ||           // No match
   distro.description.includes("developer") ||     // Match!
   distro.targetUsers.includes("developer")       // Match!
   ```
3. **Returns**: All distros with "developer" in description or targetUsers
4. **Homepage** renders matching cards

---

## 🎨 Color Mapping Example

### Ubuntu Colors
```json
"colors": {
  "primary": "#E95420",  // Orange
  "secondary": "#77216F" // Purple
}
```

### In DistroCard
```typescript
// getAccentFromColor("#E95420")
// Detects orange → returns 'orange'
// GlassPanel uses orange accent border/shadow
```

---

## 📱 Responsive Behavior

### Grid View (Desktop)
```typescript
<DistroCard distro={ubuntu} viewMode="grid" />
// Shows: Logo, Name, Category, Description, Base, Users (2)
```

### List View (Mobile)
```typescript
<DistroCard distro={ubuntu} viewMode="list" />
// Shows: Larger logo, Name, Category, Full description, All users
```

---

## 🚀 Performance Optimizations

### Memoization
```typescript
// Only recalculates when searchQuery or selectedCategory changes
const filteredDistros = useMemo(() => {
  return searchDistributions(searchQuery);
}, [searchQuery, selectedCategory]);
```

### Lazy Image Loading
```typescript
// Next.js Image component optimizes loading
<Image src={distro.logoUrl} alt={distro.name} />
```

---

## ✅ Summary

1. **JSON** stores raw data
2. **distributions.ts** provides access functions
3. **page.tsx** loads and filters data
4. **DistroCard** displays individual distribution
5. **User** sees beautiful glassmorphism cards

**The data flows seamlessly from JSON to UI!** 🎉
