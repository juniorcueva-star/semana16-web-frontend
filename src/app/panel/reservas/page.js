import Historial from './Historial';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export const metadata = { title: 'Historial' };

export default function PaginaHistorial() {
  return (
    <>
      <Banner foto={FOTOS.basquet} etiqueta="Registro" titulo="Historial por cancha" posicion="object-[center_30%]">
        <p>Elige una cancha para ver quién la usó, a qué hora y qué pasó con el balón.</p>
      </Banner>
      <Historial />
    </>
  );
}
