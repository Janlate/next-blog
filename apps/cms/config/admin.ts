import type { Core } from '@strapi/strapi';

function getPreviewPathname(uid: string, { document }: { locale?: string; document?: any }) {
  if (uid === 'api::article.article') {
    return document?.slug ? `/blog/${document.slug}` : null;
  }
  return null;
}

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT'),
    },
  },
  secrets: {
    encryptionKey: env('ENCRYPTION_KEY'),
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },
  preview: {
    enabled: true,
    config: {
      allowedOrigins: [env('CLIENT_URL')],
      async handler(uid, { documentId, locale, status }) {
        const document = await strapi.documents(uid as any).findOne({ documentId });
        const pathname = getPreviewPathname(uid, { locale, document });

        if (!pathname) return null;

        const params = new URLSearchParams({
          url: pathname,
          secret: env('PREVIEW_SECRET'),
          status,
        });

        return `${env('CLIENT_URL')}/api/preview?${params}`;
      },
    },
  },
});

export default config;
