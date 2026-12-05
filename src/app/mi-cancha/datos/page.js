import MisDatos from './MisDatos';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export const metadata = { title: 'Mis datos' };

export default function PaginaMisDatos() {
  return (
    <>
      <Banner foto={FOTOS.jugadores} etiqueta="Tu ficha" titulo="Mis datos">
        <p>Así te ve el encargado cuando llegas con tu DNI.</p>
      </Banner>
      <MisDatos />
    </>
  );
}
