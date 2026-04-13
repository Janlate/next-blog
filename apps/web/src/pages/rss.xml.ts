export const prerender = true;
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllArticles } from '../lib/strapi';

export async function GET(context: APIContext) {
  let articles: any[] = [];
  try {
    articles = await getAllArticles();
  } catch {
    // Return empty feed if Strapi is unavailable
  }

  return rss({
    title: 'Janlate Blog',
    description: 'เรื่องราวจากชีวิตประจำวัน',
    site: context.site?.toString() || 'https://janlate.dev',
    items: articles.map((article: any) => ({
      title: article.title,
      description: article.excerpt,
      link: `/blog/${article.slug}`,
      pubDate: new Date(article.publishedAt),
    })),
    customData: '<language>th</language>',
  });
}
