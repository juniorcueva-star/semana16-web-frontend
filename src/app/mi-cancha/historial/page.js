import MiHistorial from './MiHistorial';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export const metadata = { title: 'Mi historial' };

export default function PaginaMiHistorial() {
  return (
    <>
      <Banner foto={FOTOS.basquet} etiqueta="Tus partidos" titulo="Mi historial" posicion="object-[center_30%]">
        <p>Todas tus reservas, de la más nueva a la más antigua.</p>
      </Banner>
      <MiHistorial />
    </>
  );
}
