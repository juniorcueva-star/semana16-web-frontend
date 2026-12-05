import ZonaPrivada from '@/components/ZonaPrivada';

export const metadata = { title: 'Administración', robots: { index: false } };

export default function LayoutAdmin({ children }) {
  return <ZonaPrivada soloAdmin>{children}</ZonaPrivada>;
}
