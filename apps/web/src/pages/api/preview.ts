import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ request, cookies, redirect }) => {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const url = searchParams.get('url');
  const status = searchParams.get('status');

  if (secret !== import.meta.env.PREVIEW_SECRET) {
    return new Response('Invalid token', { status: 401 });
  }

  if (status === 'published') {
    cookies.delete('strapi_preview', { path: '/' });
  } else {
    cookies.set('strapi_preview', 'true', {
      path: '/',
      httpOnly: true,
      sameSite: 'none',
      secure: true,
      maxAge: 60 * 60, // 1 hour
    });
  }

  // Validate redirect URL — only allow relative paths starting with /
  const safeUrl = (url || '/').trim();
  if (!safeUrl.startsWith('/') || safeUrl.startsWith('//')) {
    return new Response('Invalid redirect URL', { status: 400 });
  }

  return redirect(safeUrl, 307);
};
