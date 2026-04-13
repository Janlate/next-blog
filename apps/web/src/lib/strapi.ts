interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

interface StrapiImage {
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
  formats?: Record<string, { url: string; width: number; height: number }>;
}

interface StrapiCategory {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description: string | null;
}

interface StrapiArticle {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  content: unknown[]; // Strapi Blocks JSON
  excerpt: string;
  cover: StrapiImage | null;
  category: StrapiCategory | null;
  tags: string[] | null;
  publishedAt: string;
  updatedAt: string;
  seoTitle: string | null;
  seoDescription: string | null;
  seoImage: StrapiImage | null;
  canonicalUrl: string | null;
  noIndex: boolean;
}

const STRAPI_URL = import.meta.env.STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = import.meta.env.STRAPI_TOKEN || '';

// Simple in-memory cache for build-time deduplication
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 60_000; // 1 minute

async function fetchAPI<T>(path: string, params: Record<string, string> = {}): Promise<StrapiResponse<T>> {
  const url = new URL(`/api${path}`, STRAPI_URL);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));

  const cacheKey = url.toString();
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data as StrapiResponse<T>;
  }

  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (STRAPI_TOKEN) {
    headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
  }

  const response = await fetch(url.toString(), { headers });
  if (!response.ok) {
    throw new Error(`Strapi API error: ${response.status} ${response.statusText}`);
  }
  const data = await response.json();
  cache.set(cacheKey, { data, timestamp: Date.now() });
  return data;
}

/** Fetch a single page of articles */
export async function getArticles(page = 1, pageSize = 10) {
  return fetchAPI<StrapiArticle[]>('/articles', {
    'populate[cover]': 'true',
    'populate[category]': 'true',
    'populate[seoImage]': 'true',
    'sort': 'publishedAt:desc',
    'pagination[page]': String(page),
    'pagination[pageSize]': String(pageSize),
    'filters[publishedAt][$notNull]': 'true',
  });
}

/** Fetch ALL articles across all pages (for build-time static generation) */
export async function getAllArticles(): Promise<StrapiArticle[]> {
  const PAGE_SIZE = 100;
  const firstPage = await getArticles(1, PAGE_SIZE);
  const allArticles = [...firstPage.data];
  const totalPages = firstPage.meta.pagination?.pageCount ?? 1;

  // Fetch remaining pages in parallel
  if (totalPages > 1) {
    const remaining = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) => getArticles(i + 2, PAGE_SIZE))
    );
    for (const page of remaining) {
      allArticles.push(...page.data);
    }
  }

  return allArticles;
}

export async function getArticle(slug: string, status: 'published' | 'draft' = 'published') {
  const params: Record<string, string> = {
    'filters[slug][$eq]': slug,
    'populate[cover]': 'true',
    'populate[category]': 'true',
    'populate[seoImage]': 'true',
  };
  if (status === 'draft') {
    params['status'] = 'draft';
  }
  const response = await fetchAPI<StrapiArticle[]>('/articles', params);
  return response.data[0] ?? null;
}

export async function getCategories() {
  return fetchAPI<StrapiCategory[]>('/categories', {
    'sort': 'name:asc',
  });
}

/** Fetch categories with error handling — returns empty array on failure */
export async function getCategoriesSafe(): Promise<StrapiCategory[]> {
  try {
    const res = await getCategories();
    return res.data;
  } catch {
    return [];
  }
}

export async function getArticlesByCategory(categorySlug: string, page = 1, pageSize = 10) {
  return fetchAPI<StrapiArticle[]>('/articles', {
    'filters[category][slug][$eq]': categorySlug,
    'populate[cover]': 'true',
    'populate[category]': 'true',
    'sort': 'publishedAt:desc',
    'pagination[page]': String(page),
    'pagination[pageSize]': String(pageSize),
    'filters[publishedAt][$notNull]': 'true',
  });
}

/** Fetch ALL articles in a category across all pages */
export async function getAllArticlesByCategory(categorySlug: string): Promise<StrapiArticle[]> {
  const PAGE_SIZE = 100;
  const firstPage = await getArticlesByCategory(categorySlug, 1, PAGE_SIZE);
  const allArticles = [...firstPage.data];
  const totalPages = firstPage.meta.pagination?.pageCount ?? 1;

  if (totalPages > 1) {
    const remaining = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) => getArticlesByCategory(categorySlug, i + 2, PAGE_SIZE))
    );
    for (const page of remaining) {
      allArticles.push(...page.data);
    }
  }

  return allArticles;
}

export function getStrapiImageUrl(image: StrapiImage | null): string | null {
  if (!image?.url) return null;
  if (image.url.startsWith('http')) return image.url;
  return `${STRAPI_URL}${image.url}`;
}

export type { StrapiArticle, StrapiCategory, StrapiImage, StrapiResponse };
