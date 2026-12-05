import Tablero from '@/components/Tablero';

export const metadata = { title: 'Reservar' };

export default function PaginaReservar() {
  return (
    <>
      <h1 className="text-4xl">Reservar para un alumno</h1>
      <p className="mt-2 mb-6 text-sm">
        1. Toca la cancha. 2. Toca la hora. 3. Elige el tiempo y escribe su DNI.
      </p>
      <Tablero modo="personal" />
    </>
  );
}
