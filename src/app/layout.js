import { Jost, Marcellus } from 'next/font/google';
import { SITIO } from '@/lib/sitio';
import './globals.css';

const titulo = Marcellus({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--fuente-titulo',
});
const texto = Jost({ subsets: ['latin', 'latin-ext'], variable: '--fuente-texto' });

export const metadata = {
  metadataBase: new URL(SITIO.url),
  title: { default: `${SITIO.nombre} · Reserva de canchas`, template: `%s · ${SITIO.nombre}` },
  description: SITIO.descripcion,
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: SITIO.nombre,
    images: ['/portada.jpg'],
  },
};

export const viewport = { themeColor: '#070d0a' };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${titulo.variable} ${texto.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
