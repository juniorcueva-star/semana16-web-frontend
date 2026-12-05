import Tablero from '@/components/Tablero';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export const metadata = { title: 'Reservar' };

export default function PaginaReservar() {
  return (
    <>
      <Banner foto={FOTOS.cancha} etiqueta="Nueva reserva" titulo="Reservar para un alumno">
        <p>1. Toca la cancha. 2. Toca la hora. 3. Elige el tiempo y escribe su DNI.</p>
      </Banner>
      <Tablero modo="personal" />
    </>
  );
}
