import BuscarAlumno from './BuscarAlumno';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export const metadata = { title: 'Buscar por DNI' };

export default async function PaginaAlumno({ searchParams }) {
  // Solo se acepta el número interno del alumno; el DNI nunca va en la dirección.
  const { id } = await searchParams;
  const inicial = /^[1-9]\d{0,8}$/.test(id ?? '') ? Number(id) : null;

  return (
    <>
      <Banner foto={FOTOS.portada} etiqueta="Mostrador" titulo="Buscar alumno por DNI" posicion="object-[70%_center]">
        <p>Pide su DNI, escribe los 8 números y revisa su foto, su reserva y su historial.</p>
      </Banner>
      <BuscarAlumno key={inicial} inicial={inicial} />
    </>
  );
}
