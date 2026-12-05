import Tablero from '@/components/Tablero';

export default function PaginaPanel() {
  return (
    <>
      <h1 className="text-4xl">Registrar reserva</h1>
      <p className="text-niebla mt-1 mb-6 text-sm">Toca una cancha y luego un horario libre.</p>
      <Tablero personal />
    </>
  );
}
