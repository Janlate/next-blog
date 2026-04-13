import type { Core } from '@strapi/strapi';

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': [
            "'self'",
            'data:',
            'blob:',
            // อนุญาตรูปจาก R2 / CDN
            process.env.CF_R2_PUBLIC_URL ?? '',
          ].filter(Boolean),
          'media-src': [
            "'self'",
            'data:',
            'blob:',
            process.env.CF_R2_PUBLIC_URL ?? '',
          ].filter(Boolean),
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      origin: ['http://localhost:4322', 'https://janlate.dev'],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
    },
  },
  { name: 'strapi::poweredBy', config: { poweredBy: 'Blog CMS' } },
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
