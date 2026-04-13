# Apple Music Design Tokens — Complete Reference

> เอกสารนี้เป็น reference เสริมจาก SKILL.md สำหรับ design tokens ที่ละเอียดยิ่งขึ้น

---

## 1. Complete Color Palette

### 1.1 Brand Colors (Extended)

```css
:root {
  /* Primary */
  --am-pink-50:   #FFF0F1;
  --am-pink-100:  #FFD6D9;
  --am-pink-200:  #FFB0B6;
  --am-pink-300:  #FF8A93;
  --am-pink-400:  #FC3C44;  /* Brand Primary */
  --am-pink-500:  #E02E36;
  --am-pink-600:  #C4232A;
  --am-pink-700:  #9E1A20;
  --am-pink-800:  #781217;
  --am-pink-900:  #520C0F;

  /* Secondary — Red */
  --am-red-400:   #FF2D55;
  --am-red-500:   #E0264A;
  --am-red-600:   #C41F3F;

  /* Purple */
  --am-purple-300: #D4A5E0;
  --am-purple-400: #B166CC;
  --am-purple-500: #9450B0;
  --am-purple-600: #7A3D94;

  /* Indigo */
  --am-indigo-300: #A8A6FF;
  --am-indigo-400: #7572FF;
  --am-indigo-500: #5B58E0;
  --am-indigo-600: #4440C4;

  /* Blue */
  --am-blue-300:  #9EC4FB;
  --am-blue-400:  #69A6F9;
  --am-blue-500:  #4A8CE0;
  --am-blue-600:  #3072C4;

  /* Cyan (สำหรับ gradient) */
  --am-cyan-300:  #6DD8F7;
  --am-cyan-400:  #35C3F3;
  --am-cyan-500:  #24A8D6;
}
```

### 1.2 iOS System Colors

```css
:root {
  /* System Colors — คงที่ทั้ง Light/Dark */
  --system-red:       #FF3B30;
  --system-orange:    #FF9500;
  --system-yellow:    #FFCC00;
  --system-green:     #34C759;
  --system-mint:      #00C7BE;
  --system-teal:      #30B0C7;
  --system-cyan:      #32ADE6;
  --system-blue:      #007AFF;
  --system-indigo:    #5856D6;
  --system-purple:    #AF52DE;
  --system-pink:      #FF2D55;
  --system-brown:     #A2845E;
}
```

### 1.3 Neutral Grays

```css
:root {
  --gray-1: #8E8E93;  /* systemGray */
  --gray-2: #AEAEB2;  /* systemGray2 — Light */
  --gray-3: #C7C7CC;  /* systemGray3 — Light */
  --gray-4: #D1D1D6;  /* systemGray4 — Light */
  --gray-5: #E5E5EA;  /* systemGray5 — Light */
  --gray-6: #F2F2F7;  /* systemGray6 — Light */
}

@media (prefers-color-scheme: dark) {
  :root {
    --gray-2: #636366;  /* systemGray2 — Dark */
    --gray-3: #48484A;  /* systemGray3 — Dark */
    --gray-4: #3A3A3C;  /* systemGray4 — Dark */
    --gray-5: #2C2C2E;  /* systemGray5 — Dark */
    --gray-6: #1C1C1E;  /* systemGray6 — Dark */
  }
}
```

---

## 2. Complete Typography Scale

### 2.1 All Text Styles with Tracking

| Style | Size | Weight | Line Height | Tracking | Optical Size |
|---|---|---|---|---|---|
| Large Title | 34px | Bold (700) | 41px | 0.37 | Display |
| Title 1 | 28px | Bold (700) | 34px | 0.36 | Display |
| Title 2 | 22px | Bold (700) | 28px | 0.35 | Display |
| Title 3 | 20px | Semibold (600) | 25px | 0.38 | Display |
| Headline | 17px | Semibold (600) | 22px | -0.41 | Text |
| Body | 17px | Regular (400) | 22px | -0.41 | Text |
| Callout | 16px | Regular (400) | 21px | -0.32 | Text |
| Subhead | 15px | Regular (400) | 20px | -0.24 | Text |
| Footnote | 13px | Regular (400) | 18px | -0.08 | Text |
| Caption 1 | 12px | Regular (400) | 16px | 0.00 | Text |
| Caption 2 | 11px | Regular (400) | 13px | 0.07 | Text |

### 2.2 Dynamic Type Scale (Accessibility)

เมื่อ user ปรับขนาดตัวอักษรในระบบ ให้ scale ตามนี้:

```
xSmall:    -3px จาก default
Small:     -2px จาก default
Medium:    -1px จาก default
Large:      0px (default)
xLarge:    +2px จาก default
xxLarge:   +4px จาก default
xxxLarge:  +6px จาก default

Accessibility sizes (AX1-AX5):
AX1: +8px
AX2: +11px
AX3: +14px
AX4: +17px
AX5: +20px
```

### 2.3 Font Weight Usage Guide

| Weight | ค่า | ใช้สำหรับ |
|---|---|---|
| Regular (400) | body, subhead, footnote, caption | เนื้อหาทั่วไป |
| Medium (500) | tab labels, badges, subtle emphasis | ข้อความที่ต้องการเน้นเล็กน้อย |
| Semibold (600) | headline, title-3, button labels | หัวข้อรอง, ปุ่ม |
| Bold (700) | large-title, title-1, title-2 | หัวข้อหลัก |
| Heavy (800) | marketing headlines only | ใช้น้อยมาก, เฉพาะ hero text |

---

## 3. Complete Spacing Reference

### 3.1 Spacing Scale (8pt Grid)

```
Token             Value    Usage
──────────────────────────────────────────
--space-0         0px      Reset
--space-px        1px      Hairline borders
--space-0.5       2px      Micro adjustment
--space-1         4px      Icon-to-text, inline
--space-2         8px      Tight gaps
--space-3         12px     Card internal padding
--space-4         16px     Standard margin/padding
--space-5         20px     Tablet margins
--space-6         24px     Section gaps (mobile)
--space-8         32px     Section gaps (tablet)
--space-10        40px     Large spacing
--space-12        48px     Section gaps (desktop)
--space-16        64px     Page-level spacing
--space-20        80px     Hero sections
--space-24        96px     Maximum spacing
```

### 3.2 Component-Specific Spacing

```
Now Playing Mini Bar:
  height: 64px
  padding-horizontal: 16px
  thumbnail-to-text gap: 12px
  controls gap: 8px
  progress bar height: 2px

Album Card:
  artwork padding: 0px
  text area padding-top: 8px
  title-to-artist gap: 2px

List Row:
  height: 64px (minimum)
  padding-horizontal: 16px
  thumbnail size: 48px
  thumbnail-to-text gap: 12px
  separator indent: 76px (16 + 48 + 12)
  trailing control gap: 8px

Tab Bar:
  height: 49px (+ safe area)
  icon-to-label gap: 2px
  tab-to-tab spacing: equal (flex)

Section Header:
  padding-horizontal: 16px
  padding-top: 24px
  padding-bottom: 8px
  title-to-action gap: 8px

Carousel:
  item gap: 12px
  first-item indent: 16px (screen padding)
  scroll-snap: start
```

---

## 4. Complete Border Radius Reference

### 4.1 Radius Scale

```
Token              Value    Usage
──────────────────────────────────────────
--radius-none      0px      Square elements
--radius-xs        4px      Small thumbnails (48px), badges
--radius-sm        8px      Album cards, standard buttons
--radius-md        12px     Playlist cards, input fields, large buttons
--radius-lg        16px     Modal sheets (top corners)
--radius-xl        24px     Full-screen modals, hero cards
--radius-2xl       32px     Pill-shaped actions (rare)
--radius-full      9999px   Circular avatars, pill badges
```

### 4.2 Concentricity Rule (สำคัญมาก)

```
เมื่อ element ซ้อนกัน corner radius ของ inner element ต้องคำนวณจาก:

  inner_radius = outer_radius - padding_between_them

ตัวอย่าง:
  Card (outer): radius 16px, padding 12px
  Thumbnail (inner): radius = 16 - 12 = 4px

  Modal (outer): radius 24px, padding 16px
  Content card (inner): radius = 24 - 16 = 8px

ถ้า padding > outer_radius → inner_radius = 0px (square)
```

---

## 5. Complete Shadow & Elevation Reference

### 5.1 Shadow Scale

```css
/* Level 0 — Flat (no elevation) */
--shadow-none: none;

/* Level 1 — Subtle lift */
--shadow-xs: 0 0.5px 1px rgba(0, 0, 0, 0.05);

/* Level 2 — Card elevation */
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08),
             0 1px 2px rgba(0, 0, 0, 0.06);

/* Level 3 — Floating elements */
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1),
             0 2px 4px rgba(0, 0, 0, 0.06);

/* Level 4 — Popovers, dropdowns */
--shadow-lg: 0 12px 40px rgba(0, 0, 0, 0.15),
             0 4px 12px rgba(0, 0, 0, 0.08);

/* Level 5 — Modals, full sheets */
--shadow-xl: 0 24px 60px rgba(0, 0, 0, 0.2),
             0 8px 20px rgba(0, 0, 0, 0.1);
```

### 5.2 Dark Mode Shadows

```css
/* ใน Dark Mode ลด opacity ลง 50% เพราะเงาไม่ค่อยเห็นบน dark bg */
@media (prefers-color-scheme: dark) {
  :root {
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.2),
                 0 1px 2px rgba(0, 0, 0, 0.15);
    --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.25),
                 0 2px 4px rgba(0, 0, 0, 0.15);
    /* ... เพิ่ม opacity ตามสัดส่วน */
  }
}

/* ทางเลือก: ใช้ glow effect แทน shadow ใน dark mode */
.glow-accent {
  box-shadow: 0 0 20px rgba(252, 60, 68, 0.3);
}
```

---

## 6. Animation Token Reference

### 6.1 Duration Scale

```css
:root {
  --duration-0:       0ms;       /* instant, no animation */
  --duration-75:      75ms;      /* micro feedback */
  --duration-100:     100ms;     /* hover states */
  --duration-150:     150ms;     /* quick transitions */
  --duration-200:     200ms;     /* button press */
  --duration-300:     300ms;     /* standard transition */
  --duration-400:     400ms;     /* modal dismiss */
  --duration-500:     500ms;     /* modal appear, player expand */
  --duration-700:     700ms;     /* emphasis, hero */
  --duration-1000:    1000ms;    /* celebration, onboarding */
}
```

### 6.2 Easing Functions

```css
:root {
  /* Standard */
  --ease-linear:      linear;
  --ease-in:          cubic-bezier(0.42, 0, 1, 1);
  --ease-out:         cubic-bezier(0, 0, 0.58, 1);
  --ease-in-out:      cubic-bezier(0.42, 0, 0.58, 1);

  /* Apple-style */
  --ease-default:     cubic-bezier(0.25, 0.1, 0.25, 1.0);
  --ease-decelerate:  cubic-bezier(0.0, 0.0, 0.2, 1.0);
  --ease-accelerate:  cubic-bezier(0.4, 0.0, 1.0, 1.0);

  /* Spring-like */
  --ease-spring:      cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-bounce:      cubic-bezier(0.34, 1.3, 0.64, 1);
  --ease-snap:        cubic-bezier(0.2, 0.9, 0.3, 1.1);
}
```

### 6.3 Animation Presets

```css
/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide Up (modal appear) */
@keyframes slideUp {
  from { transform: translateY(100%); opacity: 0.8; }
  to { transform: translateY(0); opacity: 1; }
}

/* Scale In (context menu) */
@keyframes scaleIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* Pulse (now playing indicator) */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Ambient Rotate (album glow) */
@keyframes ambientRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

---

## 7. Z-Index Scale

```css
:root {
  --z-base:          0;     /* default layer */
  --z-above:         1;     /* slightly above (stacking context) */
  --z-dropdown:      10;    /* dropdowns, tooltips */
  --z-sticky:        20;    /* sticky headers */
  --z-mini-player:   30;    /* now playing mini bar */
  --z-overlay:       40;    /* overlays, backdrops */
  --z-modal:         50;    /* modal sheets */
  --z-player:        60;    /* full-screen player */
  --z-toast:         70;    /* toast notifications */
  --z-max:           100;   /* emergency override */
}
```

---

## 8. Media Query Tokens

```css
/* Breakpoints */
@custom-media --mobile   (max-width: 767px);
@custom-media --tablet   (min-width: 768px) and (max-width: 1023px);
@custom-media --desktop  (min-width: 1024px);
@custom-media --wide     (min-width: 1280px);

/* Accessibility */
@custom-media --dark          (prefers-color-scheme: dark);
@custom-media --light         (prefers-color-scheme: light);
@custom-media --no-motion     (prefers-reduced-motion: reduce);
@custom-media --high-contrast (prefers-contrast: more);
@custom-media --touch         (hover: none) and (pointer: coarse);
@custom-media --mouse         (hover: hover) and (pointer: fine);

/* Device Pixel Ratio */
@custom-media --retina    (min-resolution: 2dppx);
@custom-media --3x        (min-resolution: 3dppx);
```

---

## 9. Tailwind CSS Utility Classes Quick Reference

สำหรับ Tailwind CSS ที่ configure ตาม SKILL.md แล้ว ให้ใช้ class names ดังนี้:

```
Text:
  text-large-title  text-title-1  text-title-2  text-title-3
  text-headline  text-body  text-callout  text-subhead
  text-footnote  text-caption-1  text-caption-2

Colors:
  text-am-label-primary  text-am-label-secondary  text-am-label-tertiary
  bg-am-bg-primary  bg-am-bg-secondary  bg-am-bg-tertiary  bg-am-bg-elevated
  text-am-pink  bg-am-pink  border-am-pink

Spacing:
  p-base-sp (16px)  m-lg-sp (24px)  gap-sm-sp (8px)

Border Radius:
  rounded-am-xs  rounded-am-sm  rounded-am-md  rounded-am-lg  rounded-am-xl

Shadows:
  shadow-am-sm  shadow-am-md  shadow-am-lg  shadow-am-xl

Transitions:
  duration-fast  duration-normal  duration-slow
  ease-am-default  ease-am-spring
```

---

*เอกสารนี้อัปเดตล่าสุด: เมษายน 2026*
*อ้างอิงจาก Apple Human Interface Guidelines, iOS 26 Liquid Glass, และ Apple Music design analysis*
