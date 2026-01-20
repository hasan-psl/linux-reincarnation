# 🚀 Quick Update Guide

**For when you just want to update your site quickly!**

## The Simple Way (Recommended)

Every time you push code to GitHub, Vercel automatically updates your site!

### Steps:

1. **Make your changes** (edit files, add content, etc.)

2. **Test locally:**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` to see your changes

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "Describe your changes here"
   git push
   ```

4. **Done!** ✨
   - Vercel automatically detects the push
   - Builds your site (takes 2-3 minutes)
   - Updates your live site automatically
   - Check progress in Vercel dashboard

---

## Common Updates

### Adding a New Linux Distribution

1. Edit `app/data/distributions.json`
2. Add a new entry following the existing format
3. Commit and push:
   ```bash
   git add app/data/distributions.json
   git commit -m "Added ExampleOS distribution"
   git push
   ```

### Changing Colors or Styles

1. Edit `app/globals.css` or component files
2. Test: `npm run dev`
3. Commit and push:
   ```bash
   git add .
   git commit -m "Updated color scheme"
   git push
   ```

### Updating Text Content

1. Edit the relevant component file (e.g., `app/page.tsx` for homepage)
2. Test: `npm run dev`
3. Commit and push:
   ```bash
   git add .
   git commit -m "Updated homepage text"
   git push
   ```

### Fixing Bugs

1. Make your fixes
2. Test: `npm run build` (to catch errors)
3. Commit and push:
   ```bash
   git add .
   git commit -m "Fixed [describe the bug]"
   git push
   ```

---

## Before Pushing: Checklist

- ✅ Code works locally (`npm run dev`)
- ✅ No build errors (`npm run build`)
- ✅ No linting errors (`npm run lint`)
- ✅ Tested on your computer first

---

## Need More Help?

See the full [Deployment Guide](./DEPLOYMENT.md) for detailed instructions.
