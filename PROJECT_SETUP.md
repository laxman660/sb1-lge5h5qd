# PR TV NEWS - Setup Instructions

## Project Overview

This is a highly-animated, multi-language news channel website for PR TV NEWS. Built with React, TypeScript, Framer Motion, and Tailwind CSS.

## Features

- ✅ Animated background with moving gradients and text
- ✅ Splash screen with logo animation
- ✅ Multi-language support (English, Telugu, Hindi)
- ✅ Sticky header with language switcher
- ✅ Welcome ticker with LIVE indicator
- ✅ News carousel and grid layout
- ✅ Dynamic news from SheetDB API
- ✅ Individual article pages with share functionality
- ✅ CEO section with styled card
- ✅ Google Maps integration
- ✅ Ads and channel information section
- ✅ Contact form and social media links
- ✅ Fully responsive design

## Required Customizations

### 1. Logo Image (IMPORTANT!)
**Path:** `/public/assets/logo-prtv.png`
**Requirements:**
- Size: 500x500 pixels (or larger, maintaining 1:1 ratio)
- Format: PNG with transparent background preferred
- Shape: Circular logo
- No white edges outside the circle

### 2. CEO Photo (IMPORTANT!)
**Path:** `/public/assets/ceo-placeholder.jpg`
**Requirements:**
- Size: 600x800 pixels (or larger, maintaining 3:4 ratio)
- Format: JPG or PNG
- Orientation: Portrait
- Subject: T. Chandra Mouli

### 3. SheetDB API Configuration
**File:** `/src/utils/api.ts`
**Line:** 3

```typescript
// REPLACE THIS with your actual SheetDB API URL
const API_URL = "https://sheetdb.io/api/v1/YOUR_API_ID";
```

**SheetDB Table Structure:**
Your Google Sheet should have these columns:
- `id` - Unique identifier (e.g., "1", "2", "3")
- `title` - News headline
- `category` - One of: Politics, Sports, Crime, Government, Local, Business, Interviews
- `date` - Format: YYYY-MM-DD (e.g., "2025-11-24")
- `imageUrl` - Full URL to news image (use Pexels or your own)
- `summary` - Short description (1-2 sentences)
- `content` - Full article text

### 4. Static Text Updates

All text content is defined in i18n translation files:
- `/src/i18n/locales/en.json` - English
- `/src/i18n/locales/te.json` - Telugu
- `/src/i18n/locales/hi.json` - Hindi

You can edit these files to change any static text on the website.

### 5. Contact Information

Contact details are in `/src/i18n/locales/en.json` (and other language files).

Current values:
- Email: prnews311@gmail.com
- Phones: 82475 79876, 95536 29273
- Location: Wanaparthy District

Edit the translation files to update these.

### 6. Google Maps Location

**File:** `/src/components/ContactSection.tsx`
**Line:** ~99

The embedded map uses these coordinates:
- Latitude: 16.36109813078931
- Longitude: 78.06590736826699

If you need to change the location, update the iframe `src` URL.

## Installation & Running

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Key Features Explained

### 1. Animated Background
- Smooth gradient animation (red/black theme)
- Moving "PR TV NEWS" text in background
- Always active across all pages

### 2. Splash Screen
- Shows on first visit only (uses sessionStorage)
- Logo with LIVE badge animation
- 2-second duration

### 3. Language Switching
- Click EN/TE/HI in header to switch
- Changes all UI text instantly
- Loads appropriate fonts (Telugu/Devanagari)
- Article translation feature (placeholder - can be connected to Google Translate API)

### 4. News Integration
- Fetches from SheetDB API
- Mock data as fallback if API fails
- Auto-sorted by date (newest first)
- Carousel shows top 5 articles

### 5. CEO Section
- Displays CEO photo with 3:4 ratio
- Contact phone numbers
- Styled TV-poster design
- Red/black gradient theme

### 6. Ads & Channel Info
- Shows channel number (13)
- Three ad categories with contact buttons
- Direct links to contact section

### 7. Contact Section
- Email, phone, and location info
- Instagram and YouTube links
- Google Maps embed
- Contact form (frontend only - needs backend integration)

## Color Scheme

- **Primary Red:** #E00000
- **Black:** #000000
- **Dark Gray:** #111111, #1A1A1A
- **White:** #FFFFFF

## Social Media Links

Update these in `/src/components/ContactSection.tsx`:
- Instagram: https://www.instagram.com/prnewsmediawnp?igsh=MTk1dGdpMnM3bGp4Zw==
- YouTube: https://youtube.com/@prnewsmedia4233?si=f7hUDACvPwjPKX0f

## Important Notes

1. **Logo & CEO Photo:** These are ESSENTIAL. The site will show placeholder SVG/gradient if images are missing, but you MUST add real images.

2. **SheetDB API:** Replace `YOUR_API_ID` in `/src/utils/api.ts` with your actual SheetDB API ID.

3. **Translation API:** Article translation currently shows "[TE] text" or "[HI] text" as a placeholder. To implement real translation:
   - Sign up for Google Translate API
   - Update the `translateText` function in `/src/utils/api.ts`
   - Add your API key to environment variables

4. **Contact Form:** Currently frontend-only (shows alert). To make it functional:
   - Set up a backend endpoint
   - Update the `handleSubmit` function in `/src/components/ContactSection.tsx`

5. **Mobile Responsive:** Fully responsive on all screen sizes (mobile, tablet, desktop)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router (navigation)
- i18next (translations)
- Lucide React (icons)

## File Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnimatedBackground.tsx
│   ├── SplashScreen.tsx
│   ├── Header.tsx
│   ├── WelcomeTicker.tsx
│   ├── NewsCard.tsx
│   ├── NewsCarousel.tsx
│   ├── CEOSection.tsx
│   ├── WeCoverSection.tsx
│   ├── AdsSection.tsx
│   └── ContactSection.tsx
├── pages/               # Page components
│   ├── HomePage.tsx
│   ├── NewsPage.tsx
│   └── ArticlePage.tsx
├── i18n/                # Internationalization
│   ├── config.ts
│   └── locales/
│       ├── en.json
│       ├── te.json
│       └── hi.json
├── utils/               # Utility functions
│   └── api.ts          # API calls (SheetDB)
├── types/               # TypeScript types
│   └── news.ts
├── App.tsx              # Main app component
└── main.tsx             # Entry point
```

## Support

For any issues or questions, contact:
- Email: prnews311@gmail.com
- Phone: 82475 79876 / 95536 29273

---

**Built with ❤️ for PR TV NEWS**
