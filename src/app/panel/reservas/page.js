import Historial from './Historial';

export const metadata = { title: 'Historial' };

export default function PaginaHistorial() {
  return (
    <>
      <h1 className="text-4xl">Historial por cancha</h1>
      <p className="text-niebla mt-2 text-sm">Elige una cancha para ver quién la usó, a qué hora y qué pasó con el balón.</p>
      <Historial />
    </>
  );
}
