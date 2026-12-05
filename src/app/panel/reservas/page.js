import Historial from './Historial';

export const metadata = { title: 'Historial' };

export default function PaginaHistorial() {
  return (
    <>
      <h1 className="text-4xl">Historial de reservas</h1>
      <p className="text-niebla mt-2 text-sm">Todas las reservas, con sus horas y el balón.</p>
      <Historial />
    </>
  );
}
