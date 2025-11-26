# PR TV NEWS - Quick Start Guide

## 🚀 Immediate Actions Required

### 1. Add Logo (HIGH PRIORITY)
```
📁 Location: /public/assets/logo-prtv.png
📐 Size: 500x500 pixels (1:1 ratio, square)
🎨 Format: PNG (transparent background preferred)
⭕ Shape: Circular logo with no white edges
```

### 2. Add CEO Photo (HIGH PRIORITY)
```
📁 Location: /public/assets/ceo-placeholder.jpg
📐 Size: 600x800 pixels (3:4 ratio, portrait)
🎨 Format: JPG or PNG
👤 Subject: T. Chandra Mouli
```

### 3. Configure SheetDB API (HIGH PRIORITY)
```
📁 File: /src/utils/api.ts
📝 Line: 3
🔧 Change: Replace "YOUR_API_ID" with your actual SheetDB API ID
```

**Your Google Sheet columns should be:**
| Column | Example | Description |
|--------|---------|-------------|
| id | "1" | Unique number |
| title | "Local Development News" | Headline |
| category | "Politics" | One of: Politics, Sports, Crime, Government, Local, Business, Interviews |
| date | "2025-11-24" | Format: YYYY-MM-DD |
| imageUrl | "https://..." | Full image URL |
| summary | "Short intro..." | 1-2 sentences |
| content | "Full story..." | Complete article |

### 4. Test Your Site
```bash
# Install dependencies (if not done)
npm install

# Run development server
npm run dev

# Open: http://localhost:5173
```

## 🎨 Customization Options

### Change Colors
Edit: `/tailwind.config.js` (lines 6-10)
- pr-red: #E00000 (primary accent)
- pr-black: #000000
- pr-dark: #111111
- pr-darker: #1A1A1A

### Change Text Content
Edit translation files:
- `/src/i18n/locales/en.json` (English)
- `/src/i18n/locales/te.json` (Telugu)
- `/src/i18n/locales/hi.json` (Hindi)

### Update Contact Info
Edit translation files (all three languages):
- Email: "prnews311@gmail.com"
- Phones: "82475 79876", "95536 29273"
- Location details

### Change Google Maps Location
Edit: `/src/components/ContactSection.tsx` (line ~99)
Update latitude/longitude in the iframe URL.

## 📱 Features Overview

✅ Animated splash screen (2 seconds, shown once)
✅ Multi-language: English, Telugu, Hindi
✅ News carousel (top 5 articles)
✅ News grid with category badges
✅ Individual article pages with sharing
✅ CEO section with contact details
✅ Google Maps integration
✅ Social media links (Instagram, YouTube)
✅ Contact form (frontend only)
✅ Mobile responsive

## 🔗 Important Links in Code

### Social Media (ContactSection.tsx)
- **Instagram:** Line ~90
- **YouTube:** Line ~95

### Map Location (ContactSection.tsx)
- **Coordinates:** Line ~99
- **Lat:** 16.36109813078931
- **Long:** 78.06590736826699

### SheetDB API (api.ts)
- **API URL:** Line 3

## 🛠️ Common Issues

### Issue: Logo/CEO photo not showing
**Solution:** Check file paths and ratios:
- Logo: `/public/assets/logo-prtv.png` (1:1)
- CEO: `/public/assets/ceo-placeholder.jpg` (3:4)

### Issue: News not loading
**Solution:** Check SheetDB API URL in `/src/utils/api.ts`
- Make sure YOUR_API_ID is replaced
- Test the API URL in your browser
- Mock data will show if API fails

### Issue: Translations not working
**Solution:** Check browser console for errors
- Font files should load from Google Fonts
- i18n config in `/src/i18n/config.ts`

### Issue: Build fails
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📦 Deployment

### Build for production:
```bash
npm run build
```

### Output location:
```
/dist/
```

Upload the entire `dist` folder to your hosting service (Netlify, Vercel, etc.)

## 🎯 Testing Checklist

- [ ] Logo displays correctly (circular, no white edges)
- [ ] CEO photo displays correctly (portrait 3:4)
- [ ] Splash screen shows for 2 seconds on first visit
- [ ] Language switcher works (EN/TE/HI)
- [ ] News loads from SheetDB
- [ ] News carousel auto-rotates
- [ ] Clicking news card opens article page
- [ ] Share buttons work (WhatsApp, Copy Link)
- [ ] CEO phone numbers are clickable
- [ ] Google Maps shows correct location
- [ ] Social media links open in new tab
- [ ] Contact form submits (shows alert)
- [ ] Mobile responsive on all screens

## 💡 Pro Tips

1. **Images:** Use high-quality images (min 800px wide) for news articles
2. **SheetDB:** Keep your Google Sheet organized and dated correctly
3. **Categories:** Stick to the defined categories for proper color coding
4. **Fonts:** Telugu/Hindi fonts load automatically when language changes
5. **Performance:** Images are lazy-loaded for better performance

## 📞 Need Help?

Contact PR TV NEWS:
- 📧 prnews311@gmail.com
- 📱 82475 79876
- 📱 95536 29273

---

**Ready to go LIVE! 🔴**
