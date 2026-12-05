import { redirect } from 'next/navigation';
import BotonSalir from './BotonSalir';
import Cabecera, { EnlaceMenu } from './Cabecera';
import { obtenerUsuario } from '@/lib/servidor';

// Layout compartido por /panel y /admin: confirma la sesión y el rol en el servidor.
export default async function ZonaPrivada({ children, soloAdmin = false }) {
  const usuario = await obtenerUsuario();
  if (!usuario) redirect('/login?expirada=1');
  if (soloAdmin && usuario.rol !== 'ADMIN') redirect('/panel');

  return (
    <>
      <Cabecera>
        <EnlaceMenu href="/panel">Plano</EnlaceMenu>
        <EnlaceMenu href="/panel/reservas">Reservas</EnlaceMenu>
        {usuario.rol === 'ADMIN' ? <EnlaceMenu href="/admin">Admin</EnlaceMenu> : null}
        <BotonSalir />
      </Cabecera>
      <main className="mx-auto min-h-svh max-w-7xl px-5 pt-32 sm:pt-24">
        <p className="text-niebla mb-1 text-sm">Hola, {usuario.nombres}</p>
        {children}
      </main>
    </>
  );
}
