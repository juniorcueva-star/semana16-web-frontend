import Reservas from './Reservas';

export const metadata = { title: 'Reservas' };

export default function PaginaReservas() {
  return (
    <>
      <h1 className="text-4xl">Reservas del día</h1>
      <Reservas />
    </>
  );
}
