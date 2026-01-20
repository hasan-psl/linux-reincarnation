# Dynamic Routing in Next.js - Simple Explanation

## What is Dynamic Routing?

**Dynamic routing** allows you to create pages that change based on the URL. Instead of creating a separate page file for each Linux distribution, we create **one template** that works for all of them.

### Real-World Analogy

Think of it like a **template letter**:
- You have one letter template
- You fill in different names and addresses
- Each person gets a personalized letter

Dynamic routing works the same way:
- We have one page template
- We fill in different distribution data
- Each distribution gets its own page

---

## How It Works in Next.js

### File Structure

```
app/
└── distro/
    └── [slug]/
        ├── page.tsx          ← The template page
        └── DistroPageContent.tsx  ← The actual content component
```

### The `[slug]` Folder

The **square brackets `[slug]`** tell Next.js: "This part of the URL can be anything!"

- `/distro/ubuntu` → `slug = "ubuntu"`
- `/distro/arch-linux` → `slug = "arch-linux"`
- `/distro/fedora` → `slug = "fedora"`

The `[slug]` is called a **dynamic segment** or **route parameter**.

---

## Step-by-Step: How a Page is Created

### Step 1: User Visits a URL

User types in browser: `https://yoursite.com/distro/ubuntu`

### Step 2: Next.js Matches the Route

Next.js sees:
- `/distro/` matches the `app/distro/` folder
- `ubuntu` matches the `[slug]` dynamic segment
- So it uses `app/distro/[slug]/page.tsx`

### Step 3: Next.js Passes the Slug

Next.js automatically extracts `"ubuntu"` from the URL and passes it to your page component:

```typescript
export default function DistroPage({ params }: { params: { slug: string } }) {
  // params.slug = "ubuntu"
  const distro = getDistributionBySlug(params.slug);
  // Now we have the Ubuntu data!
}
```

### Step 4: Your Code Fetches Data

```typescript
// Get the distribution data using the slug
const distro = getDistributionBySlug(params.slug);
// Returns: { name: "Ubuntu", description: "...", colors: {...}, ... }
```

### Step 5: Page Renders with Data

The page component renders using Ubuntu's data:
- Logo: Ubuntu logo
- Colors: Ubuntu orange (#E95420)
- Background: Ubuntu background image
- Content: Ubuntu description, strengths, etc.

---

## Code Breakdown

### The Page Component (`page.tsx`)

```typescript
// This function tells Next.js which pages to pre-render
export async function generateStaticParams() {
  const distributions = getDistributions();
  
  // Return all possible slugs
  return distributions.map((distro) => ({
    slug: distro.slug,  // "ubuntu", "arch-linux", "fedora", etc.
  }));
}

// The main page component
export default function DistroPage({ params }: { params: { slug: string } }) {
  // params.slug comes from the URL
  const distro = getDistributionBySlug(params.slug);
  
  if (!distro) {
    notFound();  // Show 404 page
  }
  
  return <DistroPageContent distro={distro} />;
}
```

### What Happens:

1. **`generateStaticParams()`**: 
   - Runs at build time
   - Tells Next.js: "Create pages for all these slugs"
   - Next.js pre-renders all pages for fast loading

2. **`DistroPage` component**:
   - Receives `params` object with the `slug`
   - Fetches the distribution data
   - Passes it to the content component

---

## URL Examples

| URL | Slug Value | Page Created |
|-----|------------|--------------|
| `/distro/ubuntu` | `"ubuntu"` | Ubuntu page |
| `/distro/arch-linux` | `"arch-linux"` | Arch Linux page |
| `/distro/fedora` | `"fedora"` | Fedora page |
| `/distro/kali-linux` | `"kali-linux"` | Kali Linux page |

All use the **same template**, but with **different data**!

---

## Static vs Dynamic Generation

### Static Generation (What We're Using)

**At Build Time:**
- Next.js creates all pages in advance
- `/distro/ubuntu` → Pre-rendered HTML file
- `/distro/arch-linux` → Pre-rendered HTML file
- All pages are ready instantly!

**Benefits:**
- ⚡ Super fast loading
- 🔍 Better for SEO
- 💰 Cheaper hosting

### Dynamic Generation (Alternative)

**At Request Time:**
- Page is created when user visits
- Slower, but always up-to-date

We use **static generation** because our data doesn't change often.

---

## How to Link to Dynamic Pages

### From Homepage

```typescript
// In DistroCard component
<Link href={`/distro/${distro.slug}`}>
  <GlassPanel>
    {/* Card content */}
  </GlassPanel>
</Link>
```

When user clicks:
- `distro.slug = "ubuntu"` → Goes to `/distro/ubuntu`
- `distro.slug = "arch-linux"` → Goes to `/distro/arch-linux`

### Manual Link

```typescript
<Link href="/distro/ubuntu">View Ubuntu</Link>
```

---

## Customization Per Distribution

Each distribution page uses its own:

### 1. Colors
```typescript
// Set CSS variables from distro data
style={{
  '--distro-primary': distro.colors.primary,  // "#E95420" for Ubuntu
  '--distro-secondary': distro.colors.secondary,
}}
```

### 2. Background Image
```typescript
style={{
  backgroundImage: `url(${distro.backgroundImageUrl})`,
}}
```

### 3. Content
- Name: `distro.name`
- Description: `distro.description`
- Strengths: `distro.strengths`
- Weaknesses: `distro.weaknesses`
- Target Users: `distro.targetUsers`

---

## Error Handling

### What if Distribution Doesn't Exist?

```typescript
const distro = getDistributionBySlug(params.slug);

if (!distro) {
  notFound();  // Shows 404 page
}
```

If user visits `/distro/nonexistent`:
- `getDistributionBySlug("nonexistent")` returns `undefined`
- `notFound()` shows the custom 404 page

---

## Key Concepts Summary

### 1. **Dynamic Segment**
- `[slug]` in folder name = variable part of URL
- Can be anything: `ubuntu`, `arch-linux`, `my-custom-distro`

### 2. **Route Parameters**
- `params.slug` = the value from the URL
- Automatically passed by Next.js

### 3. **Static Generation**
- Pages created at build time
- Fast, SEO-friendly, cost-effective

### 4. **Data Fetching**
- Use the slug to fetch the right data
- `getDistributionBySlug(params.slug)`

### 5. **One Template, Many Pages**
- One `page.tsx` file
- Creates 34+ different pages (one per distribution)

---

## Real Example Flow

### User Journey:

1. **User on Homepage**
   - Sees Ubuntu card
   - Clicks on it

2. **Browser Navigates**
   - URL changes to `/distro/ubuntu`
   - Next.js router handles it

3. **Next.js Matches Route**
   - Finds `app/distro/[slug]/page.tsx`
   - Extracts `slug = "ubuntu"`

4. **Page Component Runs**
   ```typescript
   params = { slug: "ubuntu" }
   distro = getDistributionBySlug("ubuntu")
   // Returns Ubuntu data
   ```

5. **Page Renders**
   - Hero section with Ubuntu logo
   - Orange color theme (#E95420)
   - Ubuntu background image
   - Ubuntu-specific content

6. **User Sees**
   - Beautiful Ubuntu page
   - All Ubuntu information
   - Custom styling

---

## Advantages of Dynamic Routing

✅ **DRY Principle**: Don't Repeat Yourself
- One template instead of 34+ separate files

✅ **Easy to Add New Distributions**
- Just add to JSON file
- Page automatically created!

✅ **Consistent Design**
- All pages look the same
- Easy to maintain

✅ **Type Safety**
- TypeScript ensures correct data structure
- Catches errors early

✅ **Performance**
- Static generation = fast pages
- Pre-rendered at build time

---

## Common Patterns

### Multiple Dynamic Segments

You can have multiple dynamic segments:

```
app/
└── distro/
    └── [category]/
        └── [slug]/
            └── page.tsx
```

URL: `/distro/desktop/ubuntu`
- `params.category = "desktop"`
- `params.slug = "ubuntu"`

### Optional Segments

```
app/
└── distro/
    └── [[...slug]]/
        └── page.tsx
```

Double brackets = optional, can match multiple segments.

---

## Testing Dynamic Routes

### Test URLs:

1. **Valid Distribution**
   - `/distro/ubuntu` → Should show Ubuntu page ✅

2. **Another Valid Distribution**
   - `/distro/arch-linux` → Should show Arch page ✅

3. **Invalid Distribution**
   - `/distro/nonexistent` → Should show 404 page ✅

4. **Case Sensitivity**
   - `/distro/Ubuntu` → Might not work (depends on slug format)
   - Always use lowercase slugs for consistency

---

## Summary

**Dynamic routing** = One template, many pages

- `[slug]` folder = variable URL part
- `params.slug` = the value from URL
- Fetch data using the slug
- Render page with that data
- Each distribution gets its own page!

**It's like a cookie cutter:**
- One cookie cutter (template)
- Different cookie dough (data)
- Many unique cookies (pages)!

---

## Further Reading

- [Next.js Dynamic Routes Documentation](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)
- [Static Generation](https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming#static-generation)
- [Route Parameters](https://nextjs.org/docs/app/api-reference/file-conventions/route-segments)
