import { SITIO } from '@/lib/sitio';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/panel', '/admin', '/login', '/api'] },
    sitemap: `${SITIO.url}/sitemap.xml`,
  };
}
