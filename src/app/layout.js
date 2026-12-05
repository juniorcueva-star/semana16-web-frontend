import { Asap, Big_Shoulders } from 'next/font/google';
import { SITIO } from '@/lib/sitio';
import './globals.css';

// Títulos como de marcador de estadio y texto deportivo fácil de leer.
const titulo = Big_Shoulders({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  variable: '--fuente-titulo',
});
const texto = Asap({ subsets: ['latin', 'latin-ext'], variable: '--fuente-texto' });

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

export const viewport = { themeColor: '#04140e' };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${titulo.variable} ${texto.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
