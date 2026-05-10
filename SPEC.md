# CaptionAI - Product Specification

## 1. Concept & Vision

CaptionAI is the AI-powered caption generator that creators actually want to use. Built for TikTok, YouTube Shorts, and Instagram Reels creators who know captions drive engagement but hate writing them. The product feels fast, bold, and native to the creator economy — like a tool made by someone who actually scrolls social media at 2am.

**Tagline:** "Captions that get watched."

---

## 2. Design Language

### Aesthetic Direction
Dark, high-contrast, social-native aesthetic — think Discord meets Figma's marketing site. Vibrant orange accents cut through the dark background to create energy without noise. The UI should feel premium but approachable.

### Color Palette
| Role        | Hex       | Usage                          |
|-------------|-----------|--------------------------------|
| Background  | `#0f0f0f` | Page background                |
| Surface     | `#1a1a1a` | Cards, nav, panels             |
| Border      | `#262626` | Dividers, input borders        |
| Primary     | `#f97316` | CTAs, highlights, accents      |
| Secondary   | `#ec4899` | Pink accents, badges           |
| Success     | `#22c55e` | Checkmarks, positive states    |
| Text        | `#ffffff` | Primary text                   |
| Muted       | `#666666` | Secondary text, placeholders   |

### Typography
- **Font:** Inter (Google Fonts)
- **Fallbacks:** system-ui, sans-serif
- **Weights used:** 400 (body), 500 (UI labels), 600 (subheadings), 700 (headings), 800 (hero)

### Spatial System
- Base unit: 4px
- Section padding: 80px (desktop) / 48px (mobile)
- Card padding: 24px
- Border radius: 12px (cards), 8px (buttons), 6px (inputs)

### Motion Philosophy
- Subtle entrance animations (fade-up, 400ms ease-out)
- Hover transitions: 200ms ease for all interactive elements
- No gratuitous animation — motion serves clarity, not decoration

---

## 3. Layout & Structure

### Page Structure
```
NavBar (sticky, blurs on scroll)
Hero (full-viewport-height, centered)
Caption Preview (interactive demo mockup)
Features Grid (3x2 desktop, 1x6 mobile)
How It Works (3-step horizontal flow)
Stats Bar (4 social proof numbers)
Testimonials (3 creator cards, horizontal scroll on mobile)
Pricing (3-column, center highlighted)
CTA Banner (full-width orange gradient)
Footer (4-column links + logo)
```

### Responsive Strategy
- Desktop-first at 1280px max-width container
- Breakpoints: 1024px (tablet), 768px (mobile)
- Mobile nav collapses to hamburger

---

## 4. Features & Interactions

### NavBar
- Logo (left), nav links (center), "Try Free" CTA (right)
- Sticky with backdrop-blur on scroll
- Mobile: hamburger toggle with slide-down menu

### Hero
- Headline: "Captions that get watched."
- Subheadline: "AI-powered captions in 30+ languages and 15 styles. Built for TikTok, YouTube Shorts, and Instagram Reels."
- Primary CTA: "Start Creating Free" → orange button
- Secondary CTA: "See How It Works" → ghost button
- Animated floating caption badges as visual proof

### Caption Preview
- Interactive mockup panel
- Textarea: "Paste your transcript here..."
- Style selector: 15 pill-style options (horizontal scroll)
- Preview area: renders mock animated caption on dark background
- Platform badges: TikTok / YouTube / Instagram icons

### Features Grid (6 cards)
1. **30+ Languages** — Auto-detect and translate captions
2. **15 Caption Styles** — Minimal, Bold, Animated, Neon, Retro, etc.
3. **Animated Captions** — Subtitle-style with timing
4. **Hashtag Bundles** — AI-generated hashtag groups
5. **Platform Optimization** — Crop/ratio settings per platform
6. **Batch Captioning** — Process multiple videos at once

### How It Works (3 steps)
1. **Paste Transcript or Upload** — SRT, VTT, or plain text
2. **Pick Your Caption Style** — Choose from 15 curated styles
3. **Download & Post** — SRT, VTT, or burn-in video export

### Stats Bar
- 2M+ Captions Generated
- 50K+ Creators
- 30+ Languages
- 4.9/5 Rating

### Testimonials
- 3 creator cards with avatar, name, handle, quote
- Varied: one TikTok creator, one YouTuber, one Instagram creator

### Pricing
| Tier     | Price      | Credits          | Features                              |
|----------|------------|------------------|---------------------------------------|
| Starter  | $0/mo      | 10 captions/mo   | Basic styles, watermark               |
| Growth   | $12/mo     | 50 captions/mo   | All 15 styles, no watermark           |
| Pro      | $29/mo     | Unlimited        | + Batch, commercial rights, priority  |

### CTA Banner
- Headline: "Ready to get watched?"
- Sub: "Join 50,000+ creators already using CaptionAI."
- Button: "Start for Free"

### Footer
- Logo + tagline (left)
- Product links (Features, Styles, Pricing)
- Company (About, Blog, Privacy, Terms)
- Social icons (Twitter/X, TikTok, Instagram, YouTube)
- Copyright

---

## 5. Component Inventory

### Button
- **Variants:** primary (orange fill), secondary (outline), ghost (transparent)
- **States:** default, hover (+brightness), active (scale 0.98), disabled (opacity 0.5)
- **Sizes:** sm (32px h), md (40px h), lg (48px h)

### Card (Feature / Testimonial / Pricing)
- Surface background with border
- Hover: slight border-color shift to primary
- No shadow — flat but tactile

### Input / Textarea
- Surface background, border #262626
- Focus: border-color shifts to primary with glow ring
- Placeholder: muted color

### Badge / Pill
- Style selector pills: border + text, selected = orange fill
- Language badges: small, muted background

### Nav Link
- Default: muted text
- Hover: white text with underline slide-in
- Active: white text, orange underline

---

## 6. Technical Approach

### Framework & Libraries
- **Next.js 15** with App Router
- **TypeScript** (strict)
- **Tailwind CSS v4** with `@import "tailwindcss"` + `@theme {}`
- **Lucide React** for icons
- **Inter** font via `next/font/google`

### File Structure
```
caption-ai/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── SPEC.md
└── public/
    └── (placeholder assets)
```

### Deployment
- Vercel via `npx vercel --yes --token <token>`
- Output: production URL captured post-deploy

### Architecture Notes
- All sections are Server Components unless interactivity required
- Interactive elements (preview, nav) use `"use client"` directive
- Tailwind v4: custom colors defined via `@theme {}` in globals.css
- No external API calls on landing page (pure marketing page)
