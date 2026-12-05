import MiCancha from './MiCancha';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export default async function PaginaMiCancha({ searchParams }) {
  const { nuevo } = await searchParams;
  return (
    <>
      <Banner foto={FOTOS.portada} etiqueta="Zona del alumno" titulo="Tu próximo partido" posicion="object-[70%_center]">
        <p>Elige cancha y hora. Después recoge el balón con tu DNI.</p>
      </Banner>
      <MiCancha nuevo={Boolean(nuevo)} />
    </>
  );
}
