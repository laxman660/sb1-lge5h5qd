# SheetDB Setup Guide for PR TV NEWS

## What is SheetDB?

SheetDB is a REST API that lets you use Google Sheets as a database. You upload news data to a Google Sheet, and the website fetches it automatically using their API.

---

## 📝 Step 1: Create Google Sheet

### 1.1 Create New Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Click **"+ New"** → **"Spreadsheet"**
3. Name it: **"PR TV NEWS Database"**

### 1.2 Set Up Column Headers
Create these columns in Row 1:

```
A: id
B: title
C: category
D: date
E: imageUrl
F: summary
G: content
```

**Headers must be EXACT (case-sensitive):**

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| id | title | category | date | imageUrl | summary | content |

---

## 📰 Step 2: Add News Data

### Example News Entry (Row 2):

| id | title | category | date | imageUrl | summary | content |
|----|-------|----------|------|----------|---------|---------|
| 1 | Local Development Initiative | Government | 2025-11-24 | https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg | Major infrastructure projects announced | The government has announced several infrastructure development projects aimed at improving connectivity and public facilities in the Wanaparthy district. The initiatives include road construction, water supply improvements, and new community centers. |

### Rules for Data:

**id:** Any unique number (1, 2, 3, etc.)

**title:** Headline (any length)

**category:** MUST be ONE of these exactly:
- Politics
- Sports
- Interviews
- Crime
- Government
- Local
- Business
- Events

**date:** Format exactly as YYYY-MM-DD
- ✅ 2025-11-24
- ❌ 24-11-2025
- ❌ Nov 24, 2025

**imageUrl:** Full URL to image
- Use free images from:
  - https://pexels.com (search & copy image URL)
  - https://unsplash.com
  - Your own image hosting

**summary:** 1-2 sentences describing the news

**content:** Full article text (can be multiple paragraphs)

---

## 🌐 Step 3: Share Google Sheet

### 3.1 Make Sheet Public
1. Click **"Share"** button (top right)
2. Click **"Change"** next to "Restricted"
3. Select **"Anyone with the link"**
4. Choose **"Viewer"** permission
5. Click **"Share"**
6. Copy the link and save it

### 3.2 Get the Sheet ID
From the URL:
```
https://docs.google.com/spreadsheets/d/1A2B3C4D5E6F7G8H9I0J/edit#gid=0
                            ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑
                            This is your SHEET_ID
```

---

## 🔑 Step 4: Create SheetDB Account

### 4.1 Sign Up
1. Go to [SheetDB.io](https://sheetdb.io)
2. Click **"Sign In"** (top right)
3. Choose **"Sign up with Google"**
4. Use your Google account (same one you used for the Sheet)
5. Click **"Create new API"**

### 4.2 Create API
1. Enter a name: **"PR TV NEWS"**
2. Paste your **SHEET_ID** from Step 3.2
3. Click **"Create API"**
4. You'll see your API key

---

## 🔐 Step 5: Get Your API Key

After creating the API in SheetDB, you'll see something like:

```
API URL: https://sheetdb.io/api/v1/6j7k8l9m0n1p2q3r4s5t6u
                                    ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑
                                    This is your API_ID
```

**Copy the API_ID** (the long string at the end)

---

## ⚙️ Step 6: Update Your Code

### Edit `/src/utils/api.ts`

Change **LINE 3** from:
```typescript
const API_URL = "https://sheetdb.io/api/v1/YOUR_API_ID";
```

To:
```typescript
const API_URL = "https://sheetdb.io/api/v1/6j7k8l9m0n1p2q3r4s5t6u";
```

(Replace `6j7k8l9m0n1p2q3r4s5t6u` with YOUR actual API_ID)

---

## ✅ Testing Your Setup

### 1. Run the website:
```bash
npm run dev
```

### 2. Go to http://localhost:5173

### 3. Check if news loads:
- Homepage should show your news in carousel and grid
- News page should display all articles
- Clicking an article should show full content

### 4. Troubleshooting:
- If news doesn't load, check browser console (F12)
- Make sure API key is correct
- Make sure Google Sheet is public
- Make sure column names are EXACT (case-sensitive)

---

## 🎨 Sample Complete News Entry

```
id:       5
title:    "Annual Festival Celebrates Local Culture and Traditions"
category: "Local"
date:     "2025-11-20"
imageUrl: "https://images.pexels.com/photos/1082520/pexels-photo-1082520.jpeg"
summary:  "The annual Wanaparthy cultural festival attracted thousands of visitors showcasing local traditions and crafts."
content:  "The three-day festival featured traditional music, dance performances, and local handicrafts. Thousands of visitors from nearby towns participated in the celebrations. Local artisans displayed their products, and several food stalls served traditional cuisine. Government officials lauded the event for promoting local culture and boosting tourism in the district. The festival is expected to become an annual highlight for cultural enthusiasts."
```

---

## 📊 How The Website Works

```
1. You add news to Google Sheet
   ↓
2. SheetDB reads from Google Sheet (public REST API)
   ↓
3. Website fetches from SheetDB
   ↓
4. News displays on homepage, news page, and articles
```

**NO coding required!** Just add/edit rows in Google Sheet, and the website updates automatically.

---

## 🚀 Tips for Success

✅ **DO:**
- Keep column names EXACTLY as specified
- Use YYYY-MM-DD format for dates
- Use full image URLs (starting with https://)
- Keep categories from the approved list
- Test with one article first

❌ **DON'T:**
- Don't change column names or add extra columns
- Don't use different date formats
- Don't leave empty cells in id, title, category, date
- Don't use categories not on the list

---

## 🆘 FAQ

**Q: Website still shows mock data?**
A: Check your API URL and make sure you replaced YOUR_API_ID correctly.

**Q: News shows but images don't load?**
A: Make sure image URLs are correct and start with `https://`

**Q: Date shows incorrectly?**
A: Use exactly YYYY-MM-DD format (2025-11-24, not 24-11-2025)

**Q: How to add more news later?**
A: Just add more rows to the Google Sheet. Website updates automatically!

**Q: Can I add more columns?**
A: No, stick to the 7 columns specified. Extra columns will be ignored.

**Q: What if I want to edit existing news?**
A: Just edit the cell in Google Sheet and it updates immediately on the website.

---

## 📞 Support

If you need help:
- Email: prnews311@gmail.com
- Phone: 82475 79876 / 95536 29273

---

**That's it! Your website is now powered by your Google Sheet! 🎉**

*Last Updated: November 25, 2025*
