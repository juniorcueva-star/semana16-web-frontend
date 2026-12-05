import MiHistorial from './MiHistorial';

export const metadata = { title: 'Mi historial' };

export default function PaginaMiHistorial() {
  return (
    <>
      <h1 className="text-4xl">Mi historial</h1>
      <p className="text-niebla mt-1 mb-5 text-sm">Todas tus reservas, de la más nueva a la más antigua.</p>
      <MiHistorial />
    </>
  );
}
