import Link from 'next/link';
import Hoy from './Hoy';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export default function PaginaPanel() {
  return (
    <>
      <Banner foto={FOTOS.jugadores} etiqueta="Panel del encargado" titulo="Reservas de hoy">
        <p>
          Cuando llegue el alumno, toca <strong className="text-lima">1</strong> al darle el balón y{' '}
          <strong className="text-lima">2</strong> cuando lo devuelva.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/panel/reservar" className="boton boton-lima">
            + Nueva reserva
          </Link>
          <Link href="/panel/alumno" className="boton boton-linea">
            Buscar por DNI
          </Link>
        </div>
      </Banner>
      <Hoy />
    </>
  );
}
