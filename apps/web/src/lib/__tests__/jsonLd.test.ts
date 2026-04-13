import { describe, it, expect } from 'vitest';
import {
  websiteSchema,
  blogPostingSchema,
  collectionPageSchema,
  personSchema,
  breadcrumbSchema,
} from '../jsonLd';

describe('websiteSchema', () => {
  it('returns correct @type, name, url, and SearchAction', () => {
    const result = websiteSchema('https://example.com', 'My Blog');
    expect(result['@context']).toBe('https://schema.org');
    expect(result['@type']).toBe('WebSite');
    expect(result.name).toBe('My Blog');
    expect(result.url).toBe('https://example.com');
    expect(result.potentialAction).toEqual({
      '@type': 'SearchAction',
      target: 'https://example.com/blog?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    });
  });
});

describe('blogPostingSchema', () => {
  const baseArticle = {
    title: 'Test Post',
    excerpt: 'A test',
    slug: 'test-post',
    publishedAt: '2025-01-01',
    updatedAt: '2025-01-02',
    coverUrl: 'https://example.com/img.jpg',
    authorName: 'Author',
    categoryName: 'Tech',
    tags: ['js', 'ts'],
  };

  it('returns correct @type, headline, dates, author', () => {
    const result = blogPostingSchema(baseArticle, 'https://example.com');
    expect(result['@type']).toBe('BlogPosting');
    expect(result.headline).toBe('Test Post');
    expect(result.datePublished).toBe('2025-01-01');
    expect(result.dateModified).toBe('2025-01-02');
    expect(result.author).toEqual({ '@type': 'Person', name: 'Author' });
    expect(result.url).toBe('https://example.com/blog/test-post');
  });

  it('includes image when coverUrl is provided', () => {
    const result = blogPostingSchema(baseArticle, 'https://example.com');
    expect(result.image).toEqual({
      '@type': 'ImageObject',
      url: 'https://example.com/img.jpg',
    });
  });

  it('omits image when coverUrl is null', () => {
    const result = blogPostingSchema(
      { ...baseArticle, coverUrl: null },
      'https://example.com'
    );
    expect(result.image).toBeUndefined();
  });

  it('includes articleSection and keywords when provided', () => {
    const result = blogPostingSchema(baseArticle, 'https://example.com');
    expect(result.articleSection).toBe('Tech');
    expect(result.keywords).toBe('js, ts');
  });

  it('omits articleSection and keywords when null', () => {
    const result = blogPostingSchema(
      { ...baseArticle, categoryName: null, tags: null },
      'https://example.com'
    );
    expect(result.articleSection).toBeUndefined();
    expect(result.keywords).toBeUndefined();
  });
});

describe('collectionPageSchema', () => {
  it('returns correct @type and fields', () => {
    const result = collectionPageSchema({
      title: 'Blog',
      description: 'All posts',
      url: 'https://example.com/blog',
    });
    expect(result['@type']).toBe('CollectionPage');
    expect(result.name).toBe('Blog');
    expect(result.description).toBe('All posts');
    expect(result.url).toBe('https://example.com/blog');
  });

  it('includes mainEntity when items provided', () => {
    const result = collectionPageSchema({
      title: 'Blog',
      description: 'All posts',
      url: 'https://example.com/blog',
      items: [
        { name: 'Post 1', url: 'https://example.com/blog/post-1' },
        { name: 'Post 2', url: 'https://example.com/blog/post-2' },
      ],
    });
    const mainEntity = result.mainEntity as any;
    expect(mainEntity['@type']).toBe('ItemList');
    expect(mainEntity.itemListElement).toHaveLength(2);
    expect(mainEntity.itemListElement[0].position).toBe(1);
    expect(mainEntity.itemListElement[1].position).toBe(2);
  });

  it('omits mainEntity when no items', () => {
    const result = collectionPageSchema({
      title: 'Blog',
      description: 'All posts',
      url: 'https://example.com/blog',
    });
    expect(result.mainEntity).toBeUndefined();
  });
});

describe('personSchema', () => {
  it('returns correct @type and basic fields', () => {
    const result = personSchema({
      name: 'John',
      description: 'Developer',
      url: 'https://example.com',
    });
    expect(result['@type']).toBe('Person');
    expect(result.name).toBe('John');
    expect(result.description).toBe('Developer');
    expect(result.url).toBe('https://example.com');
  });

  it('includes image when imageUrl provided', () => {
    const result = personSchema({
      name: 'John',
      description: 'Developer',
      url: 'https://example.com',
      imageUrl: 'https://example.com/photo.jpg',
    });
    expect(result.image).toBe('https://example.com/photo.jpg');
  });

  it('omits image when imageUrl not provided', () => {
    const result = personSchema({
      name: 'John',
      description: 'Developer',
      url: 'https://example.com',
    });
    expect(result.image).toBeUndefined();
  });

  it('includes sameAs when socialLinks provided', () => {
    const result = personSchema({
      name: 'John',
      description: 'Developer',
      url: 'https://example.com',
      socialLinks: ['https://twitter.com/john', 'https://github.com/john'],
    });
    expect(result.sameAs).toEqual([
      'https://twitter.com/john',
      'https://github.com/john',
    ]);
  });
});

describe('breadcrumbSchema', () => {
  it('returns correct @type with positions starting at 1', () => {
    const result = breadcrumbSchema([
      { name: 'Home', url: 'https://example.com' },
      { name: 'Blog', url: 'https://example.com/blog' },
      { name: 'Post', url: 'https://example.com/blog/post' },
    ]);
    expect(result['@type']).toBe('BreadcrumbList');
    const items = result.itemListElement as any[];
    expect(items).toHaveLength(3);
    expect(items[0].position).toBe(1);
    expect(items[0].name).toBe('Home');
    expect(items[0].item).toBe('https://example.com');
    expect(items[2].position).toBe(3);
  });
});
