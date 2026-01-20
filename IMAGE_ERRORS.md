# Image Loading Errors - Explanation

## What You're Seeing

When running `npm run dev`, you may see errors like:

```
⨯ upstream image response failed for https://example.com/logo.svg 404
```

## Why This Happens

1. **Next.js Image Optimization**: Next.js tries to optimize images at build/dev time
2. **Broken URLs**: Many distribution logo URLs in the data are incorrect or outdated
3. **404/403 Responses**: Some sites block hotlinking or the images don't exist

## What Actually Happens

✅ **The site still works!** These are warnings, not fatal errors.

- Images that fail to load show a **fallback placeholder** (first letter of the distro name)
- The `SafeImage` component handles errors gracefully
- Users see a clean interface even when images fail

## Solutions

### Option 1: Ignore the Warnings (Recommended for now)

These are just warnings. The site functions correctly with fallback placeholders.

### Option 2: Fix the URLs

Update `app/data/distributions.json` with correct logo URLs:

```json
{
  "logoUrl": "https://correct-url.com/logo.png"
}
```

### Option 3: Use Local Images

1. Download logos to `/public/logos/`
2. Update URLs to `/logos/ubuntu.png`
3. No external requests needed

### Option 4: Suppress Optimization Errors

Add to `next.config.ts`:

```typescript
images: {
  // ... existing config
  unoptimized: process.env.NODE_ENV === 'development', // Skip optimization in dev
}
```

**Note**: This disables image optimization in development, which may affect testing.

## Current Behavior

- ✅ Broken images show a fallback (first letter)
- ✅ Site works normally
- ⚠️ Terminal may show some warnings (harmless - Next.js trying to optimize)
- ✅ Production builds still work
- ✅ External images use `unoptimized` in development to reduce errors

## Technical Details

The `SafeImage` component:
- Uses `unoptimized` for external images in development
- This prevents Next.js from trying to optimize broken URLs
- In production, working images will still be optimized
- Broken images gracefully fall back to placeholders

## Recommended Action

For now, **ignore the warnings**. They don't affect functionality. When you have time:

1. Collect correct logo URLs
2. Update `distributions.json`
3. Or download logos locally

The fallback system ensures users always see something, even if images fail.
