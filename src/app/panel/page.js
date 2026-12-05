import Link from 'next/link';
import Hoy from './Hoy';

export default function PaginaPanel() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl">Reservas de hoy</h1>
        <Link href="/panel/reservar" className="boton boton-oro">
          + Nueva reserva
        </Link>
      </div>
      <p className="mt-2 mb-4 text-sm">
        Cuando llegue el alumno, toca <strong className="text-oro">1</strong> al darle el balón y{' '}
        <strong className="text-oro">2</strong> cuando lo devuelva.
      </p>
      <Hoy />
    </>
  );
}
