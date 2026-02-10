# Homepage Storyblok CMS Migration Guide

## Overview

This document tracks the migration of the static homepage to **Storyblok CMS**, enabling content updates without code changes. Currently, **English version is complete**. Vietnamese version implementation is in progress.

## Table of Contents

- [Requirements](#requirements)
- [Migration Stages](#migration-stages)
- [Project Structure Changes](#project-structure-changes)
- [How It Works: Data Flow](#how-it-works-data-flow)
- [Technical Details](#technical-details)
- [Setup & Testing Steps](#setup--testing-steps)
- [Team Setup](#in-team)
- [Troubleshooting & Debug](#troubleshooting--debug)
- [Important Notes](#important-notes)
- [Next Steps](#next-steps)
- [Reference Commands](#reference-commands)

---

## Requirements

**Why migrate to Storyblok?**

- ✅ Enable non-technical users to edit homepage content (text, images, layout)
- ✅ Visual Editor for real-time preview while editing
- ✅ Content versioning and publish workflow (Draft → Published)
- ✅ Multi-language support (EN and VI)
- ✅ No code deployment needed for content changes

**Prerequisites:**

- Storyblok account with workspace configured
- Node.js v16+
- HTTPS certificates (localhost development)

---

## Migration Stages

### ✅ Stage 1: English Homepage (COMPLETE)

- Static homepage migrated to Storyblok
- Visual Editor working with real-time updates (Bridge enabled)
- HTTPS proxy configured for local testing
- Components: Banner, Benefits, Introduction, Our Story, Testimonials, etc.

### 🚧 Stage 2: Vietnamese Homepage (IN PROGRESS)

- Create Vietnamese story variant (`home-vi`)
- URL-based routing: `/vi/home` for Vietnamese
- Language switcher with Storyblok integration
- Expected: Week of [TBD]

### 📋 Stage 3: Other Pages (FUTURE)

- Services page
- About page
- Resources & FAQs page
- Contact page

---

## Project Structure Changes

### Added Folders/Files

```
src/
├── pages/
│   ├── api/
│   │   └── preview.ts              [NEW] Preview mode endpoint for Visual Editor
│   ├── index.tsx                   [MODIFIED] Homepage with Storyblok Bridge
│   └── home.tsx                    [NEW] /home route for Visual Editor preview
│
├── types/
│   └── storyblok.ts                [NEW] Type definitions for all Storyblok components
│
├── lib/
│   └── storyblok.ts                [NEW] Storyblok API initialization & Bridge setup
│
├── components/
│   ├── StoryblokProvider.tsx        [NEW] Context provider for Storyblok
│   ├── storyblok/                  [NEW] Storyblok-specific components
│   │   ├── HomepagePage.tsx        [NEW] Homepage layout renderer
│   │   ├── BannerBlock.tsx         [NEW] Banner component (responsive text)
│   │   ├── BenefitsBlock.tsx       [NEW] Benefits section
│   │   ├── IntroductionBlock.tsx   [NEW] Introduction section
│   │   ├── OurStoryBlock.tsx       [NEW] Our Story section
│   │   ├── TestimonialBlock.tsx    [NEW] Testimonials carousel
│   │   ├── DiscountBanner.tsx      [NEW] Discount banner
│   │   ├── ContentBannerCard.tsx   [NEW] Content banner component
│   │   ├── ContactBannerCard.tsx   [NEW] Contact CTA banner
│   │   ├── BenefitItem.tsx         [NEW] Single benefit item
│   │   ├── ExpertiseItem.tsx       [NEW] Expert skill item
│   │   ├── SuccessImage.tsx        [NEW] Success story image
│   │   ├── ReviewItem.tsx          [NEW] Single review item
│   │   ├── SuccessStoriesCarousel.tsx [NEW] Success stories slider
│   │   └── ReviewItem.tsx          [NEW] Review/testimonial item
│   │
│   ├── Banner.tsx                  [MODIFIED] Keep for static pages (about, services, etc)
│   └── ParallaxSection.tsx         [MODIFIED] Parallax effect for banner
│
└── <root>
    ├── .env.local                  [NEEDS] Storyblok API token (see setup section)
    ├── localhost.pem               [NEW] HTTPS certificate for dev
    ├── localhost-key.pem           [NEW] HTTPS private key
    ├── start-https.ps1             [NEW] HTTPS proxy startup script
    └── STORYBLOK_*.md              [NEW] Documentation files
```

### Key File Changes

| File                  | Change                                                 | Why                                   |
| --------------------- | ------------------------------------------------------ | ------------------------------------- |
| `src/pages/_app.tsx`  | Added `<StoryblokProvider>` wrapper                    | Initialize Storyblok context globally |
| `src/pages/index.tsx` | Added `useStoryblok` hook                              | Enable real-time Bridge updates       |
| `package.json`        | Added `@storyblok/react` dependency                    | Storyblok SDK for React               |
| `.env.local`          | Added `NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN` | API authentication                    |

---

## How It Works: Data Flow

```
Storyblok CMS (cloud)
    ↓ (API request)
getStaticProps → Fetch "home" story
    ↓ (initial data)
React Component (index.tsx / home.tsx)
    ↓ (useStoryblok hook)
Storyblok Bridge (client-side)
    ↓ (real-time updates)
Visual Editor changes → Instant preview
    ↓ (save/publish)
Storyblok stores new version
```

---

## Technical Details

### Architecture

```
Storyblok Visual Editor (iframe)
    ↓ (via HTTPS)
localhost:3010 (HTTPS Proxy)
    ↓ (routes to)
localhost:3000 (Next.js Dev Server)
    ↓ (loads /api/preview endpoint)
    ↓ (sets preview mode cookie)
    ↓ (redirects to /home)
    ↓ (Page loads with useStoryblok hook)
    ↓ (Bridge connects + listens)
    ↓ (Real-time updates arrive)
Component re-renders (instant changes)

---

## Setup & Testing Steps

### Step 1: Storyblok Account Setup ✅ (ALREADY DONE)

Your Storyblok workspace has:

- ✅ Space configured
- ✅ "home" story created with components (Banner, Benefits, etc.)
- ✅ Visual Editor Location set to: `https://localhost:3010/`
- ✅ All component blocks defined

**Verify in Storyblok:**

1. Go to your workspace
2. Open "home" story
3. Check that Visual Editor Location is: `https://localhost:3010/`

### Step 2: Local Environment Setup

#### A. Get API Token from Storyblok

1. Storyblok workspace → **Settings** → **Access Tokens**
2. Copy the **Content API** token (public)
3. In project root, create or edit `.env.local`:
```

NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN=your_token_here

````
4. Save and restart dev server

#### B. Start Development Server

```powershell
# Terminal 1: Start Next.js dev server
cd path-to-project\richard-le-storyblok
npm run dev

# Expected output:
# ▲ Next.js 13.4.9
# - Ready in 2.5s
# - Local: http://localhost:3000
````

#### C. Setup HTTPS Proxy (One-time setup)

**Step 1: Install mkcert (generates certificates)**

```powershell
# Use Chocolatey (if installed)
choco install mkcert

# OR download manually from:
# https://github.com/FiloSottile/mkcert/releases
# Extract to a folder, then run the .exe
```

**Step 2: Generate localhost certificates**

```powershell
# Navigate to project root
cd path-to-project\richard-le-storyblok

# Generate certificates (creates localhost.pem and localhost-key.pem)
mkcert localhost

# You should see:
# Created a new certificate valid for 10 years
# Saved to: localhost.pem and localhost-key.pem
```

**Step 3: Install local-ssl-proxy (runs the proxy)**

```powershell
# Install globally (one time only)
npm install -g local-ssl-proxy

# Verify installation
local-ssl-proxy --version
```

#### D. Start HTTPS Proxy (Every time you develop)

```powershell
# Terminal 2: Run this command
cd path-to-project\richard-le-storyblok
local-ssl-proxy --source 3010 --target 3000 --cert localhost.pem --key localhost-key.pem

# Expected output:
# Proxying https://localhost:3010 -> http://localhost:3000
# Listening on port 3010
```

**Why HTTPS?** Storyblok requires secure connection for iframe security (browsers block insecure iframes).

### Step 3: Test Visual Editor

1. **Open Storyblok** → Your "home" story
2. **Visual Editor** loads at `https://localhost:3010/`
3. **Edit content** in right panel:
   - Change Banner `largeText` → See change instantly in preview ✅
   - Edit Benefits title → See change instantly ✅
   - Click Save → Saves to Storyblok draft
4. **Publish** → Changes go live on website

### Step 4: Test Published Content

1. After publishing in Storyblok
2. Stop dev server (`Ctrl+C` in Terminal 1)
3. Run:
   ```powershell
   npm run build
   npm run start
   ```
4. Visit `http://localhost:3000` or `https://localhost:3010`
5. See published changes

---

## In team

### **Quick Setup:**

```powershell
# 1. Clone the repo
git clone <repo-url>
cd richard-le-storyblok

# 2. Install mkcert
choco install mkcert

# 3. Generate own certificates
mkcert localhost

# 4. Install local-ssl-proxy
npm install -g local-ssl-proxy

# 5. Done! Now they can run dev server + proxy
npm run dev
# (in another terminal)
local-ssl-proxy --source 3010 --target 3000 --cert localhost.pem --key localhost-key.pem
```

### Current Status: Ready for Team?

✅ **YES, almost ready:**

- Your certificates are already in root (localhost.pem, localhost-key.pem)
- They work perfectly for YOUR development
- But teammates need to generate their own

📋 **Before sharing with team:**

1. Run: `git add .gitignore` (hide certificates)
2. Push to Github
3. Send teammates this guide → they'll generate their own certs

**Result:** Team will have secure local development with proper HTTPS ✅

---

## Troubleshooting & Debug

### Problem: Blank White Page on Homepage

**Possible Causes:**

1. Missing `.env.local` with API token
2. Storyblok API unreachable
3. Story data is null

**How to Debug:**

```powershell
# Check terminal where npm run dev is running
# Look for logs like:
# === STORYBLOK FETCH DEBUG ===
# Story exists: true
# Available fields: [banner, benefits, ...]
```

**Fix:**

- Verify `.env.local` has `NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN`
- Restart dev server after adding token
- Check Storyblok workspace is accessible

---

### Problem: "Connection Refused" or "Failed to Connect" on https://localhost:3010

**Possible Causes:**

1. local-ssl-proxy not running
2. Dev server (Terminal 1) not running
3. Port 3010 already in use by another app

**How to Debug:**

```powershell
# Check if local-ssl-proxy is installed
local-ssl-proxy --version

# Check if port 3010 is in use
Get-NetTCPConnection -LocalPort 3010 -ErrorAction SilentlyContinue

# Check if port 3000 is in use (dev server)
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
```

**Fix:**

```powershell
# Terminal 1 must be running:
npm run dev

# Terminal 2 must be running:
local-ssl-proxy --source 3010 --target 3000 --cert localhost.pem --key localhost-key.pem

# If port 3010 is in use, kill the process:
Stop-Process -Port 3010 -Force

# If certificates are not found:
# Make sure you're in project root and ran: mkcert localhost
```

### Problem: Browser Says "Certificate Not Trusted"

**Possible Cause:**

- Certificates not properly installed in system trust store

**Fix:**

```powershell
# Re-generate and trust certificates
mkcert install
mkcert localhost

# Restart the proxy
# (Kill current process and run command again)
local-ssl-proxy --source 3010 --target 3000 --cert localhost.pem --key localhost-key.pem
```

---

### Problem: Visual Editor Shows "Connection Refused"

**Possible Causes:**

1. HTTPS proxy not running
2. Visual Editor Location URL incorrect in Storyblok
3. Port 3010 already in use

**How to Debug:**

```powershell
# Check if proxy is running
local-ssl-proxy --version

# Check if port 3010 is in use
Get-NetTCPConnection -LocalPort 3010 -ErrorAction SilentlyContinue

# Kill process on port 3010 if needed
Stop-Process -Port 3010 -Force
```

**Fix:**

1. Verify HTTPS proxy running: `./start-https.ps1`
2. Verify Visual Editor Location in Storyblok Settings:
   ```
   https://localhost:3010/api/preview?slug=
   ```
3. Refresh page in browser

---

### Problem: Visual Editor Shows "Connection Refused"

**Possible Causes:**

1. HTTPS proxy not running
2. Visual Editor Location URL incorrect in Storyblok
3. Port 3010 already in use

**How to Debug:**

```powershell
# Check if proxy is running
local-ssl-proxy --version

# Check if port 3010 is in use
Get-NetTCPConnection -LocalPort 3010 -ErrorAction SilentlyContinue
```

**Fix:**

1. Make sure both terminals are running:

   - Terminal 1: `npm run dev` (dev server on 3000)
   - Terminal 2: `local-ssl-proxy --source 3010 --target 3000 --cert localhost.pem --key localhost-key.pem` (proxy on 3010)

2. Verify Visual Editor Location in Storyblok Settings:

   ```
   https://localhost:3010/api/preview?slug=
   ```

3. Refresh browser page

---

### Problem: "Content Not Found" in Visual Editor

**Possible Causes:**

1. Bridge not connected
2. Draft content not fetching
3. Page cached

**How to Debug:**

```
Browser Dev Tools (F12):
1. Open Console tab
2. Look for "Storyblok Bridge" logs
3. If red errors, Bridge failed to connect
```

**Fix:**

1. Refresh page in browser
2. Restart dev server: `npm run dev`
3. Verify Storyblok API token in `.env.local`

---

### Problem: "Preview Mode" Banner Always Shows

**Possible Cause:**

- Not in preview mode (accessing `/home` directly instead of via preview API)

**How to Access Preview Mode:**

- Visual Editor: Automatic when you open story in Storyblok
- Manual: Visit `https://localhost:3010/api/preview?slug=home`

---

## Data Mismatch: Field Names Don't Match

### Common Issue: Component Expects Field X, Storyblok Has Field Y

**Example:**

- BannerBlock.tsx reads: `blok.largeText`
- Storyblok schema has: `title`
- Result: Undefined → blank component

**How to Debug:**

1. Check browser console for component output
2. Open build logs: `npm run build 2>&1` (look for "STORYBLOK FETCH DEBUG")
3. Compare field names in:
   - `src/types/storyblok.ts` (TypeScript types)
   - Storyblok component schema

**Fix:**

- Update component to match Storyblok field names
- OR update Storyblok schema to match component expectations
- Both must agree!

---

## Important Notes

⚠️ **Two Things Must Run Simultaneously:**

```
Terminal 1: npm run dev              (port 3000, HTTP dev server)
Terminal 2: local-ssl-proxy --source 3010 --target 3000 --cert localhost.pem --key localhost-key.pem         (port 3010, HTTPS proxy)
↓
https://localhost:3010 connects to http://localhost:3000
```

⚠️ **API Token is Public (Not a Secret):**

- `NEXT_PUBLIC_*` prefix means it's exposed in HTML
- Only allows reading published content
- Keep secure; don't commit `.env.local` to Git

⚠️ **Preview Mode Cookies:**

- `/api/preview` sets preview cookie
- Enables draft content viewing
- Only in development

---

## Next Steps

1. ✅ Verify Storyblok account setup (all blocks created)
2. ✅ Get API token → Add to `.env.local`
3. ✅ Run dev server + HTTPS proxy → Test Visual Editor
4. 🚧 Implement Vietnamese version with URL routing
5. 📋 Migrate other pages (Services, About, etc.)

---

## Reference Commands

| Task                               | Command                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------ |
| Start dev server                   | `npm run dev`                                                                              |
| Start HTTPS proxy                  | `local-ssl-proxy --source 3010 --target 3000 --cert localhost.pem --key localhost-key.pem` |
| Generate certificates (one time)   | `mkcert localhost`                                                                         |
| Install local-ssl-proxy (one time) | `npm install -g local-ssl-proxy`                                                           |
| Build for production               | `npm run build`                                                                            |
| Run production build               | `npm run start`                                                                            |
| Check Storyblok connection         | Look for "STORYBLOK FETCH DEBUG" in npm run dev console                                    |

---
