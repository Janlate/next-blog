import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  // SEO Plugin — ตรวจ SEO ของ content ใน admin
  seo: {
    enabled: true,
  },

  // Documentation Plugin — auto-generate OpenAPI docs ที่ /documentation
  // Disabled in production to avoid exposing API schema publicly
  documentation: {
    enabled: env('NODE_ENV', 'production') !== 'production',
    config: {
      openapi: '3.0.0',
      info: {
        version: '1.0.0',
        title: 'Janlate Blog API',
        description: 'API documentation for Janlate Blog CMS',
      },
    },
  },

  // Upload configuration
  upload: {
    config: {
      // File size limit: 10MB
      sizeLimit: 10 * 1024 * 1024,
      // Cloudflare R2 (S3-compatible) สำหรับ production
      ...(env('CF_R2_ACCESS_KEY_ID')
        ? {
            provider: 'aws-s3',
            providerOptions: {
              baseUrl: env('CF_R2_PUBLIC_URL'),
              s3Options: {
                credentials: {
                  accessKeyId: env('CF_R2_ACCESS_KEY_ID'),
                  secretAccessKey: env('CF_R2_SECRET_ACCESS_KEY'),
                },
                endpoint: env('CF_R2_ENDPOINT'),
                region: 'auto',
                forcePathStyle: true,
              },
              params: {
                Bucket: env('CF_R2_BUCKET'),
              },
            },
          }
        : {}),
    },
  },
});

export default config;
