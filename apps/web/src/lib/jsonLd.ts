interface JsonLdBase {
  '@context': 'https://schema.org';
  '@type': string;
}

export function websiteSchema(siteUrl: string, siteName: string): JsonLdBase & Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

interface BlogPostingInput {
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  coverUrl: string | null;
  authorName: string;
  categoryName: string | null;
  tags: string[] | null;
}

export function blogPostingSchema(article: BlogPostingInput, siteUrl: string): JsonLdBase & Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    url: `${siteUrl}/blog/${article.slug}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    ...(article.coverUrl && {
      image: {
        '@type': 'ImageObject',
        url: article.coverUrl,
      },
    }),
    author: {
      '@type': 'Person',
      name: article.authorName,
    },
    ...(article.categoryName && {
      articleSection: article.categoryName,
    }),
    ...(article.tags?.length && {
      keywords: article.tags.join(', '),
    }),
  };
}

interface CollectionPageInput {
  title: string;
  description: string;
  url: string;
  items?: Array<{ name: string; url: string }>;
}

export function collectionPageSchema(input: CollectionPageInput): JsonLdBase & Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.title,
    description: input.description,
    url: input.url,
    ...(input.items?.length && {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: input.items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          url: item.url,
        })),
      },
    }),
  };
}

interface PersonInput {
  name: string;
  description: string;
  url: string;
  imageUrl?: string;
  socialLinks?: string[];
}

export function personSchema(person: PersonInput): JsonLdBase & Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    description: person.description,
    url: person.url,
    ...(person.imageUrl && { image: person.imageUrl }),
    ...(person.socialLinks?.length && { sameAs: person.socialLinks }),
  };
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdBase & Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
