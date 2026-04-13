# Personal Blog — Design Spec

## Overview

Personal blog built with Astro + Strapi + DaisyUI, deployed on Cloudflare Pages (frontend) and Railway (CMS + PostgreSQL).

**Style:** Modern & Colorful — Sunset Vibes palette (orange → pink → purple)
**Layout:** Card List with avatar intro on home page

## Tech Stack & Versions

**Package manager:** pnpm

| Tool | Version | Role |
|---|---|---|
| Astro | ^6.1.5 | Static site generator (frontend) |
| Strapi | ^5.41.1 | Headless CMS (backend) |
| PostgreSQL | 16+ | Database for Strapi |
| Tailwind CSS | ^4.2.2 | Utility-first CSS |
| DaisyUI | ^5.5.19 | UI component classes |
| @tailwindcss/typography | ^0.5.19 | Blog content prose styling (via @plugin for Tailwind v4) |
| pagefind | ^1.4.0 | Static full-text search |
| astro-icon | ^1.1.5 | Icon system |
| astro-seo | ^1.1.0 | Meta tags, Open Graph, Twitter Cards |
| @astrojs/sitemap | ^3.7.2 | Auto-generated sitemap |
| @astrojs/rss | ^4.0.18 | RSS feed generation |
| @astrojs/cloudflare | latest | Cloudflare Pages adapter |
| theme-change | ^2.5.0 | Dark/Light mode toggle |
| Vitest | ^4.1.4 | Unit & component testing |
| @playwright/test | ^1.59.1 | E2E browser testing |
| Lighthouse CI | latest | PageSpeed score verification |
| pnpm | ^10 | Package manager + workspaces |
| Node.js | ^22 | Runtime (required by Astro 6) |

**Notes:**
- Tailwind CSS v4 ใช้ CSS-based config (`app.css` with `@import`, `@plugin`, `@theme`) แทน `tailwind.config.js`
- DaisyUI 5 รองรับ Tailwind v4 — ใช้ `@plugin "daisyui"` ใน CSS
- Astro 6 ต้องใช้ Node 22+
- ESLint (flat config) + Prettier สำหรับ code quality

## Project Structure

```
next-blog/
├── apps/
│   ├── web/                    ← Astro frontend
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Navbar.astro
│   │   │   │   ├── Footer.astro
│   │   │   │   ├── PostCard.astro
│   │   │   │   ├── CategoryBadge.astro
│   │   │   │   ├── ShareButtons.astro
│   │   │   │   ├── SearchDialog.astro
│   │   │   │   └── ThemeToggle.astro
│   │   │   ├── layouts/
│   │   │   │   └── BaseLayout.astro
│   │   │   ├── pages/
│   │   │   │   ├── index.astro
│   │   │   │   ├── blog/
│   │   │   │   │   ├── index.astro
│   │   │   │   │   └── [slug].astro
│   │   │   │   ├── category/
│   │   │   │   │   └── [slug].astro
│   │   │   │   ├── about.astro
│   │   │   │   ├── rss.xml.ts           ← RSS feed endpoint
│   │   │   │   └── 404.astro            ← Custom 404 page
│   │   │   ├── lib/
│   │   │   │   ├── strapi.ts
│   │   │   │   ├── readingTime.ts
│   │   │   │   └── jsonLd.ts
│   │   │   └── styles/
│   │   │       └── app.css              ← Tailwind v4 CSS config (@import, @plugin, @theme)
│   │   ├── public/
│   │   │   ├── robots.txt
│   │   │   └── favicon.svg
│   │   ├── astro.config.mjs
│   │   ├── tsconfig.json
│   │   └── package.json
│   └── cms/                    ← Strapi backend
│       ├── src/api/
│       │   ├── article/
│       │   └── category/
│       ├── config/
│       │   └── database.ts
│       └── package.json
├── pnpm-workspace.yaml
├── .gitignore
├── .prettierrc
├── eslint.config.js
└── package.json
```

## Pages

### Home (`/`)
- Avatar + short intro at top
- List of recent posts as horizontal cards (thumbnail left, title + excerpt + category badge + reading time right)
- Show latest 5 posts, "ดูทั้งหมด" link to `/blog`

### Blog Listing (`/blog`)
- All posts in card list format
- Filter by category
- Pagination (10 posts per page)

### Post Detail (`/blog/[slug]`)
- Breadcrumbs (Home > Blog > Category > Post)
- Cover image
- Title, date, reading time, category badge
- Article content styled with `prose` class
- Share buttons (Twitter/X, Facebook, Line, Copy link)
- Related posts at bottom

### Category Page (`/category/[slug]`)
- Category name + description
- Posts filtered by that category

### About (`/about`)
- Personal intro, avatar, social links

## Strapi Content Types

### Article
| Field | Type | Notes |
|---|---|---|
| title | String | Required |
| slug | UID (from title) | Auto-generated |
| content | Rich Text (Blocks) | Main content |
| excerpt | Text | Short summary for cards |
| cover | Media (single) | Cover image |
| category | Relation (many-to-one) | Links to Category |
| publishedAt | DateTime | Publish date |
| tags | JSON (string array) | Tags for filtering and `article:tag` OG meta |
| seoTitle | String | Custom SEO title (optional, falls back to title) |
| seoDescription | String | Custom meta description (optional, falls back to excerpt) |
| seoImage | Media (single) | Custom OG image (optional, falls back to cover) |
| canonicalUrl | String | Optional canonical URL override |
| noIndex | Boolean | Exclude from indexing if needed (default: false) |

### Category
| Field | Type | Notes |
|---|---|---|
| name | String | Required |
| slug | UID (from name) | Auto-generated |
| description | Text | Optional |
| articles | Relation (one-to-many) | Links to Articles |

## DaisyUI Theme

Custom "sunset" theme mapped to DaisyUI tokens:

```js
// Light mode
{
  "primary": "#f97316",      // orange
  "secondary": "#ec4899",    // pink
  "accent": "#8b5cf6",       // purple
  "neutral": "#1e1e2e",
  "base-100": "#ffffff",
  "base-200": "#f9fafb",
  "base-300": "#f3f4f6",
}

// Dark mode
{
  "primary": "#fb923c",
  "secondary": "#f472b6",
  "accent": "#a78bfa",
  "neutral": "#1e1e2e",
  "base-100": "#1a1a2e",
  "base-200": "#16162a",
  "base-300": "#121226",
}
```

### DaisyUI Components Used
- `navbar` — top navigation
- `card` — blog post cards
- `badge` — category tags
- `btn` — buttons, share buttons
- `swap` — dark/light toggle
- `footer` — page footer
- `breadcrumbs` — post detail navigation
- `pagination` / `join` — page navigation
- `drawer` — mobile menu

## Features

### Dark/Light Mode
- Uses `theme-change` library
- DaisyUI `data-theme` attribute switching
- Persists choice in localStorage

### Search
- pagefind indexes all blog posts at build time
- Build command: `astro build && npx pagefind --site dist`
- SearchDialog component with DaisyUI modal
- No server needed — fully static

### Reading Time
- Custom utility in `lib/readingTime.ts`
- Extracts plain text from Strapi Rich Text (Blocks) JSON, counts words
- Formula: `Math.ceil(wordCount / 200)` minutes (200 wpm average for Thai/English)
- Displayed on cards and post detail

### Share Buttons
- Twitter/X, Facebook, Line, Copy link
- Uses native share URLs (no JS SDK needed)

## Data Flow

```
Strapi (Railway) → REST API → Astro (build time) → Static HTML → Cloudflare Pages
```

1. Author writes/edits article in Strapi admin panel
2. Strapi stores in PostgreSQL on Railway
3. Strapi lifecycle hook calls Cloudflare Pages Deploy Hook URL (configured in Cloudflare dashboard → Settings → Builds → Deploy hooks)
4. Cloudflare Pages runs build: `astro build && npx pagefind --site dist`
5. Astro fetches all articles from Strapi REST API during build
6. Static HTML + pagefind index deployed to Cloudflare CDN

## API Client (`lib/strapi.ts`)

Thin wrapper around fetch to call Strapi REST API:
- `getArticles()` — list all published articles (with pagination, populate category + cover)
- `getArticle(slug)` — single article by slug
- `getCategories()` — list all categories
- `getArticlesByCategory(slug)` — articles filtered by category slug

Uses `STRAPI_URL` and `STRAPI_TOKEN` environment variables.

### Image Handling
- Strapi stores media on local filesystem (Railway) or can use Cloudflare R2 / AWS S3 as upload provider
- Image URLs from Strapi API are absolute (`STRAPI_URL + image.url`)
- At build time, Astro downloads and optimizes images via `astro:assets` remote image support
- Output: WebP/AVIF with responsive `srcset`, served from Cloudflare CDN
- For dev: images load directly from local Strapi instance

## Deployment

| Service | Platform | Method |
|---|---|---|
| Astro frontend | Cloudflare Pages | Git push → auto build |
| Strapi CMS | Railway | Git push → auto deploy |
| PostgreSQL | Railway (plugin) | Provisioned with Strapi |

### Environment Variables

**Astro (Cloudflare Pages):**
- `STRAPI_URL` — Strapi server URL
- `STRAPI_TOKEN` — Read-only API token

**Strapi (Railway):**
- `DATABASE_URL` — PostgreSQL connection string
- `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET` — Strapi secrets

## SEO (Full Implementation)

SEO is a top priority — every aspect is designed from the ground up.

### Meta Tags & Open Graph
- `astro-seo` component in BaseLayout for per-page meta tags
- Every page has unique `title`, `description`, `canonical` URL
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name`
- Twitter Cards: `twitter:card` (summary_large_image), `twitter:title`, `twitter:description`, `twitter:image`
- Article-specific: `article:published_time`, `article:modified_time`, `article:author`, `article:section`, `article:tag`

### Strapi SEO Fields (per Article)
| Field | Type | Notes |
|---|---|---|
| seoTitle | String | Custom title for search (falls back to title) |
| seoDescription | String | Custom meta description (falls back to excerpt) |
| seoImage | Media | Custom OG image (falls back to cover) |
| canonicalUrl | String | Optional canonical URL override |
| noIndex | Boolean | Exclude from indexing if needed |

### Structured Data (JSON-LD)
Every page includes appropriate schema.org markup:
- **Home:** `WebSite` + `SearchAction` schema
- **Blog listing:** `CollectionPage` schema
- **Post detail:** `BlogPosting` schema (headline, author, datePublished, dateModified, image, description, articleBody)
- **About:** `Person` schema (name, description, social links)
- **Category:** `CollectionPage` with `itemListElement`

### Technical SEO
- `@astrojs/sitemap` — auto sitemap.xml with lastmod dates
- `robots.txt` — generated in `public/robots.txt`
- Canonical URLs on every page to prevent duplicate content
- Clean URL structure: `/blog/[slug]`, `/category/[slug]`
- Semantic HTML5: `<article>`, `<nav>`, `<main>`, `<header>`, `<footer>`, `<section>`, `<aside>`
- Heading hierarchy: single `<h1>` per page, proper `<h2>`-`<h6>` nesting
- Image optimization: `astro:assets` for WebP conversion, lazy loading, width/height attributes (no CLS)
- Alt text required on all images (enforced via Strapi field validation)

### Performance — PageSpeed 100 Target

**Goal: Lighthouse score 100 on all 4 categories (Performance, Accessibility, Best Practices, SEO)**

#### Performance (score 100)
- **Zero JS by default** — Astro ships pure HTML/CSS, no framework runtime
- **Inline critical CSS** — Astro auto-inlines small CSS; Tailwind purges unused styles to < 10KB
- **Font strategy:** Use system font stack (`font-family: system-ui`) to eliminate font load entirely. If custom font needed: self-host, preload with `<link rel="preload" as="font" crossorigin>`, use `font-display: swap`, subset to needed characters only
- **Images:**
  - `astro:assets` for build-time optimization
  - Auto-convert to WebP/AVIF with `<picture>` element
  - Explicit `width` and `height` on every `<img>` (zero CLS)
  - `loading="lazy"` for below-fold images, `loading="eager"` + `fetchpriority="high"` for LCP image
  - Responsive `srcset` with appropriate breakpoints
  - Strapi images proxied through Cloudflare for CDN caching
- **No render-blocking resources** — CSS inlined or async, no external JS blocking
- **Preconnect** to Strapi image domain: `<link rel="preconnect">`
- **Cloudflare CDN** edge caching + auto-minify HTML/CSS/JS
- **Target metrics:** LCP < 1.5s, INP < 100ms, CLS = 0, FCP < 1.0s, TTFB < 200ms

#### Accessibility (score 100)
- Semantic HTML5 elements throughout
- ARIA labels on interactive elements (theme toggle, search, mobile menu)
- Color contrast ratio ≥ 4.5:1 for all text (verified against Sunset palette)
- Focus-visible styles on all interactive elements
- Skip-to-content link
- Alt text on all images (required field in Strapi)
- Keyboard navigable: tab order, escape to close modals

#### Best Practices (score 100)
- HTTPS enforced (Cloudflare auto SSL)
- No console errors
- No deprecated APIs
- Proper image aspect ratios
- No vulnerability in dependencies

#### SEO (score 100)
- All meta tags present (title, description, canonical)
- Valid robots.txt and sitemap.xml
- Structured data (JSON-LD) on every page
- Proper heading hierarchy
- Crawlable links (no `javascript:void(0)`)
- `<html lang="th">` set
- Mobile viewport meta tag
- Tap targets ≥ 48x48px

### RSS Feed
- `/rss.xml` generated with `@astrojs/rss`
- Includes title, description, link, pubDate for each article
- Auto-discovery via `<link rel="alternate" type="application/rss+xml">` in head

### Additional
- Language attribute: `<html lang="th">`
- Favicon + Apple touch icon in head
- 404 page with helpful navigation
- Breadcrumbs with BreadcrumbList JSON-LD schema
- Internal linking strategy: related posts, category links

## Testing

### Tools
| Tool | Role |
|---|---|
| Vitest | Unit tests (fast, Vite-native) |
| Playwright | E2E tests (browser-based) |
| Lighthouse CI | PageSpeed score verification in CI |

### Unit Tests (Vitest)
- `lib/strapi.ts` — API client functions return correct data shape, handle errors
- `lib/readingTime.ts` — word count extraction from Strapi Blocks JSON, correct minute calculation
- `lib/jsonLd.ts` — structured data output matches schema.org specs

### Component Tests (Vitest + Astro container API)
- `PostCard.astro` — renders title, excerpt, category badge, reading time
- `Navbar.astro` — renders navigation links, mobile menu toggle
- `ShareButtons.astro` — generates correct share URLs
- `ThemeToggle.astro` — renders swap component
- `CategoryBadge.astro` — renders badge with correct color

### E2E Tests (Playwright)
- Home page loads, displays post list
- Blog listing page shows posts with pagination
- Post detail page renders content, breadcrumbs, share buttons
- Category page filters posts correctly
- Search dialog opens, finds posts by keyword
- Dark/Light mode toggle works and persists
- 404 page shows on invalid URL
- All pages are mobile responsive

### Lighthouse CI
- Run in GitHub Actions on every PR
- Assert all 4 scores ≥ 95 (allow minor variance)
- Fail the build if scores drop below threshold

### Project Structure (test files)
```
apps/web/
├── src/lib/__tests__/
│   ├── strapi.test.ts
│   ├── readingTime.test.ts
│   └── jsonLd.test.ts
├── tests/
│   └── e2e/
│       ├── home.spec.ts
│       ├── blog.spec.ts
│       ├── post.spec.ts
│       ├── category.spec.ts
│       ├── search.spec.ts
│       ├── theme.spec.ts
│       └── 404.spec.ts
├── vitest.config.ts
└── playwright.config.ts
```
