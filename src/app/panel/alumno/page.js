import BuscarAlumno from './BuscarAlumno';

export const metadata = { title: 'Buscar por DNI' };

export default async function PaginaAlumno({ searchParams }) {
  // Solo se acepta el número interno del alumno; el DNI nunca va en la dirección.
  const { id } = await searchParams;
  const inicial = /^[1-9]\d{0,8}$/.test(id ?? '') ? Number(id) : null;

  return (
    <>
      <h1 className="text-4xl">Buscar alumno por DNI</h1>
      <p className="mt-2 mb-5 text-sm">
        Pide su DNI, escribe los 8 números y revisa su foto, su reserva y su historial.
      </p>
      <BuscarAlumno key={inicial} inicial={inicial} />
    </>
  );
}
