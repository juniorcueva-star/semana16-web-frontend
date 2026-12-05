import { obtenerCanchas } from '@/lib/servidor';
import { SITIO } from '@/lib/sitio';

export const revalidate = 3600;

export default async function sitemap() {
  const canchas = await obtenerCanchas();
  const ids = canchas.length ? canchas.map((c) => c.id) : [1, 2, 3];

  return [
    { url: SITIO.url, changeFrequency: 'daily', priority: 1 },
    { url: `${SITIO.url}/registro`, changeFrequency: 'monthly', priority: 0.8 },
    ...ids.map((id) => ({
      url: `${SITIO.url}/canchas/${id}`,
      changeFrequency: 'daily',
      priority: 0.7,
    })),
  ];
}
