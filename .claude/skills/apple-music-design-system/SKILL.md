---
name: apple-music-design-system
description: >
  ใช้ Skill นี้เมื่อต้องการออกแบบ Application ที่ได้รับแรงบันดาลใจจาก Apple Music Design Language
  ครอบคลุมทั้ง Web (React/Next.js + Tailwind CSS) และ Mobile (React Native)
  Trigger เมื่อผู้ใช้พูดถึง: ออกแบบแอป, design system, Apple Music style, modern app design,
  Liquid Glass, glassmorphism, music app UI, media app design, dark mode design,
  หรือต้องการสร้าง UI ที่มีสไตล์ premium และ immersive
  Skill จะให้ design guidelines, design tokens, component patterns, และ layout principles
  ที่สามารถนำไปใช้สร้าง production-ready application ได้ทันที
---

# Apple Music Design System Skill

> *"Design is not just what it looks like and feels like. Design is how it works."* — Steve Jobs

Skill นี้คือ **design language reference** ที่สกัดจาก Apple Music ผสานกับ Apple Human Interface Guidelines (HIG) เวอร์ชันล่าสุด (iOS 26 / Liquid Glass) เพื่อใช้เป็นแนวทางออกแบบ Application ทั้ง Web และ Mobile ที่มีสไตล์ premium, immersive, และ content-first

---

## สารบัญ

1. [Design Philosophy](#1-design-philosophy)
2. [Color System](#2-color-system)
3. [Typography](#3-typography)
4. [Spacing & Layout](#4-spacing--layout)
5. [Materials & Visual Effects](#5-materials--visual-effects)
6. [Component Patterns](#6-component-patterns)
7. [Motion & Animation](#7-motion--animation)
8. [Navigation Patterns](#8-navigation-patterns)
9. [Responsive & Cross-Platform](#9-responsive--cross-platform)
10. [Dark Mode](#10-dark-mode)
11. [Implementation Guide](#11-implementation-guide)
12. [Quick Reference](#12-quick-reference)

---

## 1. Design Philosophy

Apple Music ยึดหลักการออกแบบ 6 ข้อที่ทำให้มันรู้สึก "inevitable" ทุกครั้งที่ใช้งาน:

### 1.1 Content is King
เนื้อหา (artwork, album, playlist) คือพระเอก — UI ทั้งหมดมีหน้าที่ "หายตัว" เพื่อให้ content โดดเด่น ไม่มี UI element ไหนแย่งความสนใจจาก content

### 1.2 Depth Through Translucency
สร้างความลึกด้วย material layers ที่โปร่งแสง แทนที่จะใช้ drop shadow หนักๆ Apple ใช้ blur + vibrancy เพื่อบอก spatial hierarchy — อะไรอยู่หน้า อะไรอยู่หลัง

### 1.3 Dynamic Color Harmony
สีไม่ได้ fixed ตายตัว — มันปรับตาม content โดยเฉพาะ album artwork ที่ dominant color จะซึมเข้าไปใน background, player controls, และ navigation ทำให้ทุกหน้าจอมี personality ไม่ซ้ำกัน

### 1.4 Fluid & Responsive Interaction
ทุก interaction ตอบสนองทันที ไม่มี "รอ" — gesture-based navigation, spring animations, และ haptic feedback ทำให้รู้สึกเป็นธรรมชาติ

### 1.5 Simplicity Through Reduction
ถ้าเอาออกได้โดยไม่เสีย function ให้เอาออก — ลด UI chrome ให้เหลือน้อยที่สุด ใช้ gesture แทนปุ่ม ใช้ context แทน label

### 1.6 Accessibility as Foundation
ไม่ใช่ afterthought — Dynamic Type, contrast ratios, reduced motion, VoiceOver ทุกอย่างออกแบบมาตั้งแต่แรก

---

## 2. Color System

### 2.1 Brand Colors

```
Primary Pink:     #FC3C44  rgb(252, 60, 68)   — CTA หลัก, active states
Primary Red:      #FF2D55  rgb(255, 45, 85)   — accent, highlights
Secondary Pink:   #FA57C1  rgb(250, 87, 193)  — gradients, decorative
Purple:           #B166CC  rgb(177, 102, 204)  — categories, genre tags
Indigo:           #7572FF  rgb(117, 114, 255)  — secondary actions
Blue:             #69A6F9  rgb(105, 166, 249)  — links, informational
```

### 2.2 Signature Gradient

```css
/* Apple Music Signature Gradient */
background: linear-gradient(-45deg,
  #35C3F3 0%,
  #8B9FE8 20%,
  #E681D8 39%,
  #FFA9A4 76%,
  #FED2CE 100%
);
```

### 2.3 Semantic Colors

ใช้ semantic naming แทน hardcoded values เพื่อรองรับ Light/Dark mode อัตโนมัติ:

| Token Name | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `--color-label-primary` | `#000000` | `#FFFFFF` | ข้อความหลัก |
| `--color-label-secondary` | `rgba(60,60,67,0.6)` | `rgba(235,235,245,0.6)` | ข้อความรอง |
| `--color-label-tertiary` | `rgba(60,60,67,0.3)` | `rgba(235,235,245,0.3)` | ข้อความ hint |
| `--color-label-quaternary` | `rgba(60,60,67,0.18)` | `rgba(235,235,245,0.18)` | disabled, placeholder |
| `--color-bg-primary` | `#FFFFFF` | `#000000` | พื้นหลังหลัก |
| `--color-bg-secondary` | `#F2F2F7` | `#1C1C1E` | พื้นหลังรอง (grouped) |
| `--color-bg-tertiary` | `#FFFFFF` | `#2C2C2E` | พื้นหลังชั้นที่ 3 |
| `--color-bg-elevated` | `#FFFFFF` | `#1C1C1E` | modals, sheets |
| `--color-separator` | `rgba(60,60,67,0.29)` | `rgba(84,84,88,0.6)` | เส้นคั่น |
| `--color-fill-primary` | `rgba(120,120,128,0.2)` | `rgba(120,120,128,0.36)` | fill elements |
| `--color-accent` | `#FC3C44` | `#FC3C44` | accent color (คงที่) |

### 2.4 Dynamic Album Color Extraction

เมื่อแสดง content ที่มี artwork ให้ดึง dominant color จาก image มาใช้เป็น background ambient:

```
วิธีการ:
1. Extract dominant color จาก artwork image
2. ลด saturation ลง 20-30% เพื่อไม่ให้จัดเกินไป
3. ใช้เป็น background gradient ผสมกับ base background
4. ปรับ opacity ตาม scroll position (ยิ่ง scroll ลง ยิ่งจาง)
```

### 2.5 สีที่ห้ามใช้

- ห้ามใช้ pure black (#000000) เป็น background ใน Light Mode
- ห้ามใช้ pure white (#FFFFFF) เป็น text ใน Light Mode
- ห้ามใช้สีที่ contrast ratio ต่ำกว่า WCAG AA (4.5:1 สำหรับ text ปกติ, 3:1 สำหรับ large text)

---

## 3. Typography

### 3.1 Font Stack

```css
/* Primary — ใช้กับทุก platform */
font-family: 'SF Pro Display', 'SF Pro Text', -apple-system, BlinkMacSystemFont,
             'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

/* สำหรับ Web ที่ไม่มี SF Pro — fallback ไปที่ Roboto */
font-family: 'Roboto', -apple-system, BlinkMacSystemFont, sans-serif;
```

> **หมายเหตุ:** SF Pro Display ใช้กับขนาด 20pt ขึ้นไป (letter-spacing แน่นกว่า, เส้นบางกว่า) | SF Pro Text ใช้กับขนาดต่ำกว่า 20pt (letter-spacing กว้างกว่า, เส้นหนากว่า เพื่อ readability)

### 3.2 Type Scale

| Token | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| `--type-large-title` | 34px | Bold (700) | 41px | หน้าจอหลัก, hero sections |
| `--type-title-1` | 28px | Bold (700) | 34px | section headers |
| `--type-title-2` | 22px | Bold (700) | 28px | sub-section headers |
| `--type-title-3` | 20px | Semibold (600) | 25px | card titles |
| `--type-headline` | 17px | Semibold (600) | 22px | list item titles |
| `--type-body` | 17px | Regular (400) | 22px | เนื้อหาหลัก |
| `--type-callout` | 16px | Regular (400) | 21px | supporting info |
| `--type-subhead` | 15px | Regular (400) | 20px | metadata, subtitle |
| `--type-footnote` | 13px | Regular (400) | 18px | timestamps, badges |
| `--type-caption-1` | 12px | Regular (400) | 16px | labels, tags |
| `--type-caption-2` | 11px | Regular (400) | 13px | ขนาดเล็กสุด |

### 3.3 Font Weight Reference

```
Ultralight: 100    Thin: 200    Light: 300
Regular: 400       Medium: 500  Semibold: 600
Bold: 700          Heavy: 800   Black: 900
```

### 3.4 Typography Rules

- **Minimum font size:** 11px (caption-2) — ห้ามเล็กกว่านี้
- **Body text:** ใช้ Regular (400) เท่านั้น ห้ามใช้ Light สำหรับ body
- **Headings:** ใช้ Bold หรือ Semibold เพื่อสร้าง hierarchy ที่ชัดเจน
- **Letter spacing:** ปล่อยให้ system จัดการ ไม่ต้อง manual tracking
- **Line height:** ใช้ ratio 1.3-1.5x ของ font size (ค่าตามตาราง)
- **Text alignment:** Left-aligned เสมอ (ยกเว้น centered สำหรับ hero content)
- **Truncation:** ใช้ ellipsis (...) สำหรับ text ที่ยาวเกิน ไม่ตัดกลางคำ

---

## 4. Spacing & Layout

### 4.1 8-Point Grid System

ทุกค่า spacing ต้องเป็น **ทวีคูณของ 4px** โดยมี base unit คือ 8px:

```
--space-2xs:   2px    (micro adjustment เท่านั้น)
--space-xs:    4px    (icon gaps, inline spacing)
--space-sm:    8px    (tight element spacing)
--space-md:    12px   (medium gaps)
--space-base:  16px   (standard padding, margins)
--space-lg:    24px   (section gaps)
--space-xl:    32px   (major section spacing)
--space-2xl:   48px   (page-level spacing)
--space-3xl:   64px   (hero spacing)
```

### 4.2 Content Margins

```
Mobile (< 768px):
  - Screen edge padding: 16px
  - Card-to-card gap: 12px
  - Section gap: 24px

Tablet (768px - 1024px):
  - Screen edge padding: 20px
  - Card-to-card gap: 16px
  - Section gap: 32px

Desktop (> 1024px):
  - Content max-width: 1200px (centered)
  - Screen edge padding: 24px
  - Card-to-card gap: 16px
  - Section gap: 48px
```

### 4.3 Touch Targets

```
Minimum touch target: 44px × 44px (บังคับสำหรับทุก interactive element)
Recommended touch target: 48px × 48px
Space between touch targets: ≥ 8px
```

### 4.4 Card Layout Patterns

**Album Card (Portrait):**
```
Width: fluid (grid-based)
Aspect ratio: 1:1 (artwork) + text area below
Artwork corner radius: 8px
Card padding: 0px (artwork) / 8px top (text area)
Text: Title (headline) + Artist (subhead, secondary color)
Max lines: Title 2 lines, Artist 1 line
```

**Playlist Card (Wide):**
```
Width: fluid
Aspect ratio: 16:9 or 4:3
Corner radius: 12px
Overlay gradient: bottom 40% → transparent to black 60% opacity
Text overlay: Title (title-3, white) + Description (subhead, white 70%)
```

**Now Playing Mini Bar:**
```
Height: 64px
Position: fixed bottom, above tab bar
Background: material-thick with blur
Thumbnail: 48px × 48px, corner radius 4px
Controls: play/pause + skip (44px touch targets)
```

### 4.5 Corner Radius Scale

```
--radius-xs:    4px    (thumbnails เล็ก, badges)
--radius-sm:    8px    (album cards, buttons)
--radius-md:    12px   (playlist cards, input fields)
--radius-lg:    16px   (modal sheets, large cards)
--radius-xl:    24px   (full-screen modals, hero cards)
--radius-full:  9999px (pills, circular avatars)

สูตรคำนวณ: ถ้า element ซ้อนกัน ให้ inner radius = outer radius - padding
(Concentricity Principle)
```

---

## 5. Materials & Visual Effects

### 5.1 Liquid Glass (iOS 26 Design Language)

Liquid Glass คือ material ใหม่ของ Apple ที่ไม่ใช่แค่ blur ธรรมดา — มัน **refract และ reflect** แสงจากเบื้องหลัง เหมือนแก้วจริงๆ

**การ implement บน Web:**

```css
/* Thin Material — สำหรับ interactive elements, navigation */
.material-thin {
  background: rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Regular Material — สำหรับ sidebars, grouped sections */
.material-regular {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Thick Material — สำหรับ maximum separation, popovers */
.material-thick {
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(80px) saturate(200%);
  -webkit-backdrop-filter: blur(80px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.4);
}

/* Dark Mode variants */
[data-theme="dark"] .material-thin {
  background: rgba(30, 30, 30, 0.5);
  border-color: rgba(255, 255, 255, 0.08);
}

[data-theme="dark"] .material-regular {
  background: rgba(30, 30, 30, 0.65);
  border-color: rgba(255, 255, 255, 0.1);
}

[data-theme="dark"] .material-thick {
  background: rgba(30, 30, 30, 0.82);
  border-color: rgba(255, 255, 255, 0.12);
}
```

### 5.2 Vibrancy

Vibrancy ดึงสีจากเบื้องหลังขึ้นมาผสมกับ foreground content:

```css
/* Vibrancy Label — สำหรับ text บน material */
.vibrancy-label {
  color: rgba(0, 0, 0, 0.85);
  mix-blend-mode: multiply;
}

/* Vibrancy Secondary Label */
.vibrancy-label-secondary {
  color: rgba(0, 0, 0, 0.55);
  mix-blend-mode: multiply;
}

/* Dark Mode */
[data-theme="dark"] .vibrancy-label {
  color: rgba(255, 255, 255, 0.92);
  mix-blend-mode: screen;
}
```

### 5.3 Shadow System

```css
/* Elevation Level 1 — cards, thumbnails */
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08),
             0 1px 2px rgba(0, 0, 0, 0.06);

/* Elevation Level 2 — floating elements, popovers */
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1),
             0 2px 4px rgba(0, 0, 0, 0.06);

/* Elevation Level 3 — modals, overlays */
--shadow-lg: 0 12px 40px rgba(0, 0, 0, 0.15),
             0 4px 12px rgba(0, 0, 0, 0.08);

/* Elevation Level 4 — full-screen sheets */
--shadow-xl: 0 24px 60px rgba(0, 0, 0, 0.2),
             0 8px 20px rgba(0, 0, 0, 0.1);
```

### 5.4 Overlay Gradients

```css
/* Content overlay gradient (สำหรับ text บน artwork) */
.artwork-overlay {
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.7) 0%,
    rgba(0, 0, 0, 0.3) 40%,
    transparent 100%
  );
}

/* Ambient glow effect (album color bleeding) */
.ambient-glow {
  position: absolute;
  inset: -20%;
  background: radial-gradient(
    ellipse at center,
    var(--album-dominant-color) 0%,
    transparent 70%
  );
  opacity: 0.3;
  filter: blur(60px);
  z-index: -1;
}
```

---

## 6. Component Patterns

### 6.1 Now Playing Player (Full Screen)

```
Layout:
┌──────────────────────────────┐
│  ← ▼ (collapse)     •••     │  ← Navigation bar
│                              │
│  ┌──────────────────────┐    │
│  │                      │    │
│  │    Album Artwork     │    │  ← 1:1 ratio, rounded 12px
│  │    (dynamic glow)    │    │
│  │                      │    │
│  └──────────────────────┘    │
│                              │
│  Song Title                  │  ← title-2, bold, primary color
│  Artist Name                 │  ← body, regular, accent color (tappable)
│                              │
│  ━━━━━━━━●━━━━━━━━━━━━━━━━━  │  ← Progress bar
│  1:23              -2:47     │  ← caption-1, tertiary color
│                              │
│       ⏮    ▶️    ⏭          │  ← Control buttons (44px targets)
│                              │
│  🔀        🔉━━━━━━━━━🔊   🔁  │  ← Volume + shuffle/repeat
│                              │
│  📝    🎵    📋    ≡         │  ← Lyrics, AirPlay, Queue, More
└──────────────────────────────┘
```

### 6.2 Mini Player Bar

```
┌─────────────────────────────────────┐
│  🖼 Song Title — Artist    ▶️  ⏭   │  ← 64px height, material background
└─────────────────────────────────────┘
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    ← Thin progress line (2px)
```

### 6.3 Album Card Component

```
┌──────────────┐
│              │
│   Artwork    │  ← 1:1, corner-radius 8px
│              │
└──────────────┘
Album Title      ← headline, primary color, max 2 lines
Artist Name      ← subhead, secondary color, max 1 line
```

### 6.4 Horizontal Carousel

```
  Section Title              ดูทั้งหมด →
  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌──
  │    │ │    │ │    │ │    │ │
  │    │ │    │ │    │ │    │ │
  └────┘ └────┘ └────┘ └────┘ └──
  Title   Title   Title   Title
  Sub     Sub     Sub     Sub

Specs:
- Horizontal scroll with snap points
- First item aligned to screen padding (16px)
- Card gap: 12px
- Peek: แสดงขอบของ card ถัดไปเพื่อบอกว่า scroll ได้
- Scroll behavior: scroll-snap-type: x mandatory
```

### 6.5 List Row

```
┌──────────────────────────────────────┐
│ 🖼  Title                    •••  ▶️ │
│ 48  Subtitle                         │
└──────────────────────────────────────┘
─────────────────────────────────────────  ← separator (indent จาก thumbnail)

Specs:
- Row height: 64px minimum
- Thumbnail: 48px × 48px, corner-radius 4px
- Separator: indent 72px from left (thumbnail + gap)
- Swipe actions: right-to-left reveals options
```

### 6.6 Tab Bar

```
┌─────────────────────────────────────┐
│  🏠      🔍      📚      📻      👤  │
│ ฟังเลย   ค้นหา   คลัง   วิทยุ   โปรไฟล์│
└─────────────────────────────────────┘

Specs:
- Height: 49px (+ safe area inset bottom)
- Background: material-thick
- Active: accent color (#FC3C44)
- Inactive: secondary label color
- Icon size: 25px × 25px
- Label: caption-2 (11px)
- iOS 26: Liquid Glass capsule shape, floats above content
```

### 6.7 Search Interface

```
┌──────────────────────────────────────┐
│  🔍 ค้นหาเพลง ศิลปิน อัลบั้ม          │  ← Search bar with material bg
├──────────────────────────────────────┤
│                                      │
│  เพิ่งค้นหา                           │  ← Recent searches
│  ┌─────┐ ┌─────┐ ┌─────┐            │
│  │ tag │ │ tag │ │ tag │            │
│  └─────┘ └─────┘ └─────┘            │
│                                      │
│  หมวดหมู่                             │  ← Category grid (2 columns)
│  ┌──────────┐ ┌──────────┐          │
│  │  Pop     │ │  Rock    │          │
│  └──────────┘ └──────────┘          │
│  ┌──────────┐ ┌──────────┐          │
│  │  Hip-Hop │ │  R&B     │          │
│  └──────────┘ └──────────┘          │
└──────────────────────────────────────┘
```

---

## 7. Motion & Animation

### 7.1 Animation Principles

- **Responsive:** animation เริ่มทันทีที่ user interact ไม่มี delay
- **Natural:** ใช้ spring physics แทน linear easing
- **Purposeful:** ทุก animation มีเหตุผล — บอก spatial relationship, ให้ feedback, หรือ guide attention
- **Respectful:** ตรวจสอบ `prefers-reduced-motion` เสมอ ถ้า user ปิด motion ให้ใช้ instant transition

### 7.2 Timing & Easing

```css
/* Standard transitions */
--duration-instant:  100ms   /* hover states, color changes */
--duration-fast:     200ms   /* button feedback, toggles */
--duration-normal:   300ms   /* page transitions, modals */
--duration-slow:     500ms   /* complex animations, reveals */
--duration-emphasis: 700ms   /* hero animations, celebrations */

/* Easing curves — Apple-style spring physics */
--ease-default:  cubic-bezier(0.25, 0.1, 0.25, 1.0);  /* standard */
--ease-in:       cubic-bezier(0.42, 0, 1, 1);          /* accelerate */
--ease-out:      cubic-bezier(0, 0, 0.58, 1);          /* decelerate */
--ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1);    /* overshoot */
--ease-bounce:   cubic-bezier(0.34, 1.3, 0.64, 1);     /* subtle bounce */

/* Reduced motion override */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 7.3 Key Animations

**Player Expand/Collapse:**
```
Expand: mini player → full player
  - Duration: 500ms
  - Easing: spring
  - Artwork scales from 48px to full-width
  - Background fades in with album color
  - Controls fade in with 100ms stagger delay

Collapse: full player → mini player
  - Duration: 400ms
  - Easing: ease-out
  - Reverse of expand
  - Support: swipe down gesture to trigger
```

**Album Art Ambient Animation:**
```
- Subtle rotation of gradient: 10 seconds per cycle
- Opacity pulse: 0.2 → 0.35, 8 seconds per cycle
- Blur amount: stays constant at 60px
- Only animate when player is active
```

**Carousel Snap:**
```
- Scroll deceleration: fast (iOS default)
- Snap: mandatory to card start position
- Overshoot: allow 20% overscroll with rubber-band
```

**Page Transition:**
```
Push: incoming page slides from right (100% → 0%) with slight fade (0.8 → 1)
Pop: outgoing page slides to right (0% → 100%) with slight fade (1 → 0.8)
Duration: 350ms
Easing: ease-in-out
Previous page: slight parallax (0% → -30%)
```

---

## 8. Navigation Patterns

### 8.1 Tab-Based Navigation (หลัก)

**5 Tabs หลัก:**
1. **ฟังเลย (Listen Now)** — personalized recommendations, recently played
2. **ค้นหา (Search)** — search + categories
3. **คลังเพลง (Library)** — user's saved content
4. **วิทยุ (Radio)** — live stations, shows
5. **โปรไฟล์ (Profile)** — settings, subscription

**Behavior:**
- Tab preserves scroll position เมื่อกลับมา
- Double-tap tab = scroll to top
- Tab bar ซ่อนเมื่อ full-screen player เปิด
- Tab bar ใช้ material background (Liquid Glass ใน iOS 26)

### 8.2 Drill-Down Navigation

```
Tab → Section → Detail → Sub-detail
เช่น: ฟังเลย → Playlist → Album → Artist Page

- ใช้ back button หรือ swipe right to go back
- Navigation title แสดง context ปัจจุบัน
- Large title ยุบเป็น inline title เมื่อ scroll ลง
```

### 8.3 Modal Presentations

```
Half-sheet:   สำหรับ quick actions (add to playlist, share)
              - Detent: 50% ของหน้าจอ
              - Drag indicator bar ด้านบน
              - Dismiss: swipe down

Full-sheet:   สำหรับ complex flows (Now Playing, settings)
              - Covers full screen
              - Close button มุมขวาบน
              - Dismiss: swipe down หรือ tap close

Context Menu: Long-press reveals actions
              - Blur background ด้านหลัง
              - Haptic feedback เมื่อ appear
              - Preview + action list
```

### 8.4 Gesture Map

| Gesture | Action | Context |
|---|---|---|
| Tap | Select / Activate | ทุก interactive element |
| Long Press | Context menu | Cards, list items |
| Swipe Right | Go back | Navigation stack |
| Swipe Down | Dismiss modal/player | Sheets, full-screen player |
| Swipe Left on Row | Reveal actions | List items |
| Horizontal Scroll | Browse carousel | Content sections |
| Pull Down | Refresh content | List views |

---

## 9. Responsive & Cross-Platform

### 9.1 Breakpoints

```css
/* Mobile First */
--bp-sm:   640px;   /* Small phones → larger phones */
--bp-md:   768px;   /* Phones → tablets */
--bp-lg:   1024px;  /* Tablets → desktop */
--bp-xl:   1280px;  /* Desktop → wide desktop */
--bp-2xl:  1536px;  /* Wide desktop */
```

### 9.2 Layout Adaptations

**Mobile (< 768px):**
- Single column layout
- Bottom tab bar navigation
- Full-width cards
- Carousel: 2.3 items visible (peek next)
- Player: full-screen modal

**Tablet (768px - 1024px):**
- Sidebar navigation (optional)
- 2-3 column grid
- Split view: list + detail
- Carousel: 4-5 items visible
- Player: sidebar panel or modal

**Desktop (> 1024px):**
- Fixed sidebar navigation (left)
- 3-5 column grid
- Persistent mini player at bottom
- Content max-width: 1200px
- Player: bottom bar + expandable panel

### 9.3 Grid System

```css
/* Responsive grid สำหรับ album/playlist cards */
.content-grid {
  display: grid;
  gap: var(--space-base);  /* 16px */
  grid-template-columns:
    repeat(auto-fill, minmax(160px, 1fr));  /* Mobile */
}

@media (min-width: 768px) {
  .content-grid {
    grid-template-columns:
      repeat(auto-fill, minmax(180px, 1fr));  /* Tablet */
  }
}

@media (min-width: 1024px) {
  .content-grid {
    grid-template-columns:
      repeat(auto-fill, minmax(200px, 1fr));  /* Desktop */
  }
}
```

---

## 10. Dark Mode

### 10.1 Dark Mode Principles

Apple Music ถูกออกแบบมาให้ **dark-first** เพราะเป็น media app ที่ content (artwork) ต้องโดดเด่น:

- **Background:** ใช้ true black (#000000) สำหรับ OLED displays
- **Elevated surfaces:** ไม่ใช้ true black แต่ใช้ dark gray (#1C1C1E) เพื่อแยก layers
- **Text:** White (#FFFFFF) สำหรับ primary, ลด opacity สำหรับ secondary/tertiary
- **Accent colors:** คงสีเดิมแต่ปรับ brightness เพิ่มเล็กน้อยเพื่อ contrast
- **Materials:** blur intensity เพิ่มขึ้นเล็กน้อยใน dark mode

### 10.2 Implementation

```css
/* Dark mode detection */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary: #000000;
    --color-bg-secondary: #1C1C1E;
    --color-bg-tertiary: #2C2C2E;
    --color-bg-elevated: #1C1C1E;
    --color-label-primary: #FFFFFF;
    --color-label-secondary: rgba(235, 235, 245, 0.6);
    --color-label-tertiary: rgba(235, 235, 245, 0.3);
    --color-separator: rgba(84, 84, 88, 0.6);
  }
}

/* Manual toggle support */
[data-theme="dark"] { /* same values */ }
[data-theme="light"] { /* light values */ }
```

### 10.3 Dark Mode สิ่งที่ต้องระวัง

- **Dynamic album colors:** สีอาจสว่างเกินไปใน dark mode → ลด brightness ลง 20% และเพิ่ม overlay dark gradient
- **Images:** ไม่ต้อง invert แต่อาจลด brightness เล็กน้อย (filter: brightness(0.9))
- **Borders:** ใช้ rgba white แทน rgba black (เพราะ surface มืดแล้ว)
- **Shadows:** ลด visibility ลง (เงาไม่ค่อยเห็นบน dark bg) ใช้ subtle glow แทนได้

---

## 11. Implementation Guide

### 11.1 Tailwind CSS Configuration

```js
// tailwind.config.js — Apple Music Design Tokens
module.exports = {
  theme: {
    extend: {
      colors: {
        'am-pink': '#FC3C44',
        'am-red': '#FF2D55',
        'am-purple': '#B166CC',
        'am-indigo': '#7572FF',
        'am-blue': '#69A6F9',
        'am-bg': {
          primary: 'var(--color-bg-primary)',
          secondary: 'var(--color-bg-secondary)',
          tertiary: 'var(--color-bg-tertiary)',
          elevated: 'var(--color-bg-elevated)',
        },
        'am-label': {
          primary: 'var(--color-label-primary)',
          secondary: 'var(--color-label-secondary)',
          tertiary: 'var(--color-label-tertiary)',
        },
      },
      fontFamily: {
        sans: ['Roboto', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Roboto', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        'large-title': ['34px', { lineHeight: '41px', fontWeight: '700' }],
        'title-1': ['28px', { lineHeight: '34px', fontWeight: '700' }],
        'title-2': ['22px', { lineHeight: '28px', fontWeight: '700' }],
        'title-3': ['20px', { lineHeight: '25px', fontWeight: '600' }],
        'headline': ['17px', { lineHeight: '22px', fontWeight: '600' }],
        'body': ['17px', { lineHeight: '22px', fontWeight: '400' }],
        'callout': ['16px', { lineHeight: '21px', fontWeight: '400' }],
        'subhead': ['15px', { lineHeight: '20px', fontWeight: '400' }],
        'footnote': ['13px', { lineHeight: '18px', fontWeight: '400' }],
        'caption-1': ['12px', { lineHeight: '16px', fontWeight: '400' }],
        'caption-2': ['11px', { lineHeight: '13px', fontWeight: '400' }],
      },
      spacing: {
        '2xs': '2px',
        'xs': '4px',
        'sm-sp': '8px',
        'md-sp': '12px',
        'base-sp': '16px',
        'lg-sp': '24px',
        'xl-sp': '32px',
        '2xl-sp': '48px',
        '3xl-sp': '64px',
      },
      borderRadius: {
        'am-xs': '4px',
        'am-sm': '8px',
        'am-md': '12px',
        'am-lg': '16px',
        'am-xl': '24px',
      },
      boxShadow: {
        'am-sm': '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'am-md': '0 4px 12px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
        'am-lg': '0 12px 40px rgba(0,0,0,0.15), 0 4px 12px rgba(0,0,0,0.08)',
        'am-xl': '0 24px 60px rgba(0,0,0,0.2), 0 8px 20px rgba(0,0,0,0.1)',
      },
      transitionTimingFunction: {
        'am-default': 'cubic-bezier(0.25, 0.1, 0.25, 1.0)',
        'am-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'am-bounce': 'cubic-bezier(0.34, 1.3, 0.64, 1)',
      },
      transitionDuration: {
        'instant': '100ms',
        'fast': '200ms',
        'normal': '300ms',
        'slow': '500ms',
        'emphasis': '700ms',
      },
    },
  },
}
```

### 11.2 CSS Custom Properties (Base)

```css
:root {
  /* Colors — Light Mode */
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #F2F2F7;
  --color-bg-tertiary: #FFFFFF;
  --color-bg-elevated: #FFFFFF;
  --color-label-primary: #000000;
  --color-label-secondary: rgba(60, 60, 67, 0.6);
  --color-label-tertiary: rgba(60, 60, 67, 0.3);
  --color-label-quaternary: rgba(60, 60, 67, 0.18);
  --color-separator: rgba(60, 60, 67, 0.29);
  --color-fill-primary: rgba(120, 120, 128, 0.2);
  --color-accent: #FC3C44;

  /* Materials */
  --material-thin-bg: rgba(255, 255, 255, 0.45);
  --material-thin-blur: 20px;
  --material-regular-bg: rgba(255, 255, 255, 0.6);
  --material-regular-blur: 40px;
  --material-thick-bg: rgba(255, 255, 255, 0.78);
  --material-thick-blur: 80px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary: #000000;
    --color-bg-secondary: #1C1C1E;
    --color-bg-tertiary: #2C2C2E;
    --color-bg-elevated: #1C1C1E;
    --color-label-primary: #FFFFFF;
    --color-label-secondary: rgba(235, 235, 245, 0.6);
    --color-label-tertiary: rgba(235, 235, 245, 0.3);
    --color-label-quaternary: rgba(235, 235, 245, 0.18);
    --color-separator: rgba(84, 84, 88, 0.6);
    --color-fill-primary: rgba(120, 120, 128, 0.36);

    --material-thin-bg: rgba(30, 30, 30, 0.5);
    --material-regular-bg: rgba(30, 30, 30, 0.65);
    --material-thick-bg: rgba(30, 30, 30, 0.82);
  }
}
```

### 11.3 Accessibility Checklist

```
✅ ทุก text ผ่าน WCAG AA contrast ratio (4.5:1 body, 3:1 large text)
✅ ทุก interactive element มี touch target ≥ 44px × 44px
✅ รองรับ prefers-reduced-motion
✅ รองรับ prefers-color-scheme (auto dark mode)
✅ รองรับ prefers-contrast (high contrast mode)
✅ Font size ไม่ต่ำกว่า 11px
✅ Focus states ชัดเจนสำหรับ keyboard navigation
✅ Images มี alt text
✅ Dynamic Type / scalable text support
✅ Screen reader labels สำหรับ icon-only buttons
```

---

## 12. Quick Reference

### Design Token Summary

| Category | Token | Value |
|---|---|---|
| **Accent** | `--color-accent` | `#FC3C44` |
| **Body Font** | `--type-body` | `17px / 22px / 400` |
| **Heading Font** | `--type-title-1` | `28px / 34px / 700` |
| **Base Spacing** | `--space-base` | `16px` |
| **Card Radius** | `--radius-sm` | `8px` |
| **Modal Radius** | `--radius-xl` | `24px` |
| **Touch Target** | min size | `44px × 44px` |
| **Transition** | default | `300ms ease` |
| **Grid** | base unit | `8px` |
| **Min Font** | caption-2 | `11px` |

### Do's & Don'ts

**Do:**
- ใช้ content เป็นตัวนำ UI
- ใช้ semantic colors เพื่อรองรับ dark mode
- ใช้ material/blur สร้าง depth
- ใช้ 8pt grid สำหรับ spacing ทุกค่า
- Test กับ reduced-motion preference
- ให้ album artwork สี bleed เข้า background

**Don't:**
- ใช้ hard-coded colors (ให้ใช้ CSS variables)
- ใช้ font size ต่ำกว่า 11px
- ใช้ touch target เล็กกว่า 44px
- ใช้ drop shadow หนักๆ (ใช้ blur/material แทน)
- ใส่ animation ที่ไม่มี purpose
- Ignore `prefers-reduced-motion`
- ใช้ pure white text บน light background

---

## อ้างอิงเพิ่มเติม

สำหรับ design tokens เพิ่มเติม ดูที่ `references/DESIGN-TOKENS.md`

### แหล่งข้อมูลอ้างอิง

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Apple Design Resources](https://developer.apple.com/design/resources/)
- [iOS 26 Figma Kit](https://www.figma.com/community/file/1527721578857867021/ios-and-ipados-26)
- [Apple Music UI Kit (Figma)](https://www.figma.com/community/file/1377364496499750549/apple-music-ui-kit)
- [SF Pro Font](https://developer.apple.com/fonts/)
- [Apple Music Brand Colors — Mobbin](https://mobbin.com/colors/brand/apple-music)
