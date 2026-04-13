import type { APIRoute, GetStaticPaths } from 'astro';
import { getAllArticles } from '../../lib/strapi';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const prerender = true;

// Load Kanit font (TTF) for Thai text rendering
const fontPath = join(process.cwd(), 'src/assets/kanit-regular.ttf');
const fontData = readFileSync(fontPath);

export const getStaticPaths: GetStaticPaths = async () => {
  const articles = await getAllArticles();
  return articles.map((article) => ({
    params: { slug: article.slug },
    props: { title: article.title, category: article.category?.name || '' },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const { title, category } = props as { title: string; category: string };

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          fontFamily: 'Kanit',
        },
        children: [
          category
            ? {
                type: 'div',
                props: {
                  style: {
                    color: '#4ade80',
                    fontSize: '24px',
                    marginBottom: '20px',
                  },
                  children: category,
                },
              }
            : null,
          {
            type: 'div',
            props: {
              style: {
                color: '#ffffff',
                fontSize: title.length > 40 ? '48px' : '56px',
                lineHeight: 1.3,
                maxWidth: '1000px',
              },
              children: title,
            },
          },
          {
            type: 'div',
            props: {
              style: {
                color: '#9ca3af',
                fontSize: '28px',
                marginTop: '40px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              },
              children: 'Janlate Blog',
            },
          },
        ].filter(Boolean),
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Kanit',
          data: fontData,
          weight: 400,
          style: 'normal' as const,
        },
      ],
    }
  );

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  });
  const png = resvg.render().asPng();

  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
