import { redirect } from 'next/navigation';
import BotonSalir from '@/components/BotonSalir';
import Cabecera from '@/components/Cabecera';
import { obtenerUsuario } from '@/lib/servidor';

export const metadata = { title: 'Mi cancha', robots: { index: false } };

export default async function LayoutAlumno({ children }) {
  const usuario = await obtenerUsuario();
  if (!usuario) redirect('/login?destino=/mi-cancha');
  if (usuario.rol !== 'ALUMNO') redirect('/panel');

  return (
    <>
      <Cabecera>
        <BotonSalir />
      </Cabecera>
      <main className="mx-auto min-h-svh max-w-7xl px-5 pt-24 pb-16">
        <p className="text-niebla mb-1 text-sm">Hola, {usuario.nombres}</p>
        {children}
      </main>
    </>
  );
}
