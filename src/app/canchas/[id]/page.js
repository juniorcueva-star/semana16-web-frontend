import { notFound } from 'next/navigation';
import Cabecera, { EnlaceMenu } from '@/components/Cabecera';
import Pie from '@/components/Pie';
import Tablero from '@/components/Tablero';
import { obtenerCanchas } from '@/lib/servidor';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

const FOTO_DE = { 2: FOTOS.jugadores, 3: FOTOS.basquet };

async function buscar(params) {
  const { id } = await params;
  if (!/^[1-9]\d{0,8}$/.test(id)) notFound();

  const canchas = await obtenerCanchas();
  const cancha = canchas.find((c) => c.id === Number(id));
  // Si el backend no respondió, no se puede saber si existe: se muestra la página igual.
  if (!cancha && canchas.length > 0) notFound();
  return { id: Number(id), nombre: cancha?.nombre ?? `Cancha ${id}` };
}

export async function generateMetadata({ params }) {
  const { id, nombre } = await buscar(params);
  return {
    title: nombre,
    description: `Horarios libres y reservados de ${nombre}.`,
    alternates: { canonical: `/canchas/${id}` },
  };
}

export default async function PaginaCancha({ params }) {
  const { id, nombre } = await buscar(params);

  return (
    <>
      <Cabecera>
        <EnlaceMenu href="/" className="max-sm:hidden">
          Inicio
        </EnlaceMenu>
        <EnlaceMenu href="/registro">Registrarme</EnlaceMenu>
        <EnlaceMenu href="/login">Ingresar</EnlaceMenu>
      </Cabecera>
      <main className="mx-auto min-h-svh max-w-7xl px-5 pt-24">
        <Banner foto={FOTO_DE[id] ?? FOTOS.cancha} etiqueta="Disponibilidad" titulo={nombre}>
          <p>Mira las horas libres y entra con tu cuenta para reservar.</p>
        </Banner>
        <Tablero key={id} canchaInicial={id} />
      </main>
      <Pie />
    </>
  );
}
