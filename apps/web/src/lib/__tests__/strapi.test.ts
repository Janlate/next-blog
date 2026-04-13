import { describe, it, expect, vi, beforeEach } from 'vitest';

// We need to mock import.meta.env before importing the module
vi.stubGlobal('import', { meta: { env: {} } });

// Since strapi.ts uses import.meta.env at module level, we need to handle this
// We'll dynamically import after setting up mocks

describe('strapi API client', () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockReset();
  });

  // Helper to create a mock response
  function mockResponse(data: any, ok = true, status = 200) {
    return {
      ok,
      status,
      statusText: ok ? 'OK' : 'Internal Server Error',
      json: () => Promise.resolve(data),
    };
  }

  describe('getArticles', () => {
    it('calls correct URL with pagination params and returns data', async () => {
      const responseData = { data: [{ id: 1, title: 'Test' }], meta: { pagination: { page: 1, pageSize: 10, pageCount: 1, total: 1 } } };
      mockFetch.mockResolvedValueOnce(mockResponse(responseData));

      const { getArticles } = await import('../strapi');
      const result = await getArticles(1, 10);

      expect(mockFetch).toHaveBeenCalledOnce();
      const calledUrl = mockFetch.mock.calls[0][0];
      expect(calledUrl).toContain('/api/articles');
      expect(calledUrl).toContain('pagination%5Bpage%5D=1');
      expect(calledUrl).toContain('pagination%5BpageSize%5D=10');
      expect(calledUrl).toContain('sort=publishedAt%3Adesc');
      expect(result.data).toEqual([{ id: 1, title: 'Test' }]);
    });
  });

  describe('getArticle', () => {
    it('filters by slug and returns first item', async () => {
      const responseData = { data: [{ id: 1, slug: 'test-post', title: 'Test' }], meta: {} };
      mockFetch.mockResolvedValueOnce(mockResponse(responseData));

      const { getArticle } = await import('../strapi');
      const result = await getArticle('test-post');

      const calledUrl = mockFetch.mock.calls[0][0];
      expect(calledUrl).toContain('filters%5Bslug%5D%5B%24eq%5D=test-post');
      expect(result).toEqual({ id: 1, slug: 'test-post', title: 'Test' });
    });

    it('returns null when no article found', async () => {
      const responseData = { data: [], meta: {} };
      mockFetch.mockResolvedValueOnce(mockResponse(responseData));

      const { getArticle } = await import('../strapi');
      const result = await getArticle('nonexistent');

      expect(result).toBeNull();
    });
  });

  describe('getCategories', () => {
    it('calls correct URL', async () => {
      const responseData = { data: [{ id: 1, name: 'Tech', slug: 'tech' }], meta: {} };
      mockFetch.mockResolvedValueOnce(mockResponse(responseData));

      const { getCategories } = await import('../strapi');
      const result = await getCategories();

      const calledUrl = mockFetch.mock.calls[0][0];
      expect(calledUrl).toContain('/api/categories');
      expect(calledUrl).toContain('sort=name%3Aasc');
      expect(result.data).toEqual([{ id: 1, name: 'Tech', slug: 'tech' }]);
    });
  });

  describe('getArticlesByCategory', () => {
    it('filters by category slug', async () => {
      const responseData = { data: [{ id: 1, title: 'Tech Post' }], meta: {} };
      mockFetch.mockResolvedValueOnce(mockResponse(responseData));

      const { getArticlesByCategory } = await import('../strapi');
      const result = await getArticlesByCategory('tech', 1, 10);

      const calledUrl = mockFetch.mock.calls[0][0];
      expect(calledUrl).toContain('filters%5Bcategory%5D%5Bslug%5D%5B%24eq%5D=tech');
      expect(result.data).toEqual([{ id: 1, title: 'Tech Post' }]);
    });
  });

  describe('getStrapiImageUrl', () => {
    it('returns full URL for relative paths', async () => {
      const { getStrapiImageUrl } = await import('../strapi');
      const result = getStrapiImageUrl({ url: '/uploads/img.jpg', alternativeText: null, width: 100, height: 100 });
      // STRAPI_URL defaults to http://localhost:1337
      expect(result).toBe('http://localhost:1337/uploads/img.jpg');
    });

    it('returns original for absolute URLs', async () => {
      const { getStrapiImageUrl } = await import('../strapi');
      const result = getStrapiImageUrl({ url: 'https://cdn.example.com/img.jpg', alternativeText: null, width: 100, height: 100 });
      expect(result).toBe('https://cdn.example.com/img.jpg');
    });

    it('returns null for null input', async () => {
      const { getStrapiImageUrl } = await import('../strapi');
      const result = getStrapiImageUrl(null);
      expect(result).toBeNull();
    });
  });

  describe('fetchAPI error handling', () => {
    it('throws on non-ok response', async () => {
      mockFetch.mockResolvedValueOnce(mockResponse(null, false, 500));

      const { getArticles } = await import('../strapi');
      await expect(getArticles()).rejects.toThrow('Strapi API error: 500');
    });
  });
});
