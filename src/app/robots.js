import { SITIO } from '@/lib/sitio';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/mi-cancha', '/panel', '/admin', '/login', '/api'] },
    sitemap: `${SITIO.url}/sitemap.xml`,
  };
}
