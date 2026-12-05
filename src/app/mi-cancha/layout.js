import { redirect } from 'next/navigation';
import Marquesina from '@/components/Marquesina';
import MenuAlumno from '@/components/MenuAlumno';
import { obtenerUsuario } from '@/lib/servidor';

export const metadata = {
  title: { absolute: 'Mi cancha · La Cancha', template: '%s · La Cancha' },
  robots: { index: false },
};

export default async function LayoutAlumno({ children }) {
  const usuario = await obtenerUsuario();
  if (!usuario) redirect('/login?destino=/mi-cancha');
  if (usuario.rol !== 'ALUMNO') redirect('/panel');

  return (
    <>
      <MenuAlumno />
      <main className="mx-auto min-h-svh max-w-7xl px-5 pt-6 pb-16">
        <p className="text-niebla mb-3">Hola, {usuario.nombres}</p>
        {children}
      </main>
      <Marquesina />
    </>
  );
}
