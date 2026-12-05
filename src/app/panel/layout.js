import ZonaPrivada from '@/components/ZonaPrivada';

export const metadata = {
  title: { absolute: 'Panel · La Cancha', template: '%s · La Cancha' },
  robots: { index: false },
};

export default function LayoutPanel({ children }) {
  return <ZonaPrivada>{children}</ZonaPrivada>;
}
