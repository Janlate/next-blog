import { defineMiddleware } from 'astro:middleware';

const STRAPI_URL = import.meta.env.STRAPI_URL || 'http://localhost:1337';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();

  // Security headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://giscus.app https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      `img-src 'self' data: https: ${STRAPI_URL}`,
      `connect-src 'self' ${STRAPI_URL} https://www.google-analytics.com`,
      "frame-src 'self' https://giscus.app",
    ].join('; ')
  );

  return response;
});
