import { redirect } from 'next/navigation';
import Marquesina from './Marquesina';
import BotonSalir from './BotonSalir';
import Cabecera, { EnlaceMenu } from './Cabecera';
import { obtenerUsuario } from '@/lib/servidor';

// Layout compartido por /panel y /admin: solo personal. Se confirma en el servidor.
export default async function ZonaPrivada({ children, soloAdmin = false }) {
  const usuario = await obtenerUsuario();
  if (!usuario) redirect('/login?expirada=1');
  if (usuario.rol === 'ALUMNO') redirect('/mi-cancha');
  if (soloAdmin && usuario.rol !== 'ADMIN') redirect('/panel');

  return (
    <>
      <Cabecera flotante={false}>
        <EnlaceMenu href="/panel">Hoy</EnlaceMenu>
        <EnlaceMenu href="/panel/alumno">Buscar DNI</EnlaceMenu>
        <EnlaceMenu href="/panel/reservar">Reservar</EnlaceMenu>
        <EnlaceMenu href="/panel/reservas">Historial</EnlaceMenu>
        {usuario.rol === 'ADMIN' ? <EnlaceMenu href="/admin">Admin</EnlaceMenu> : null}
        <BotonSalir />
      </Cabecera>
      <main className="mx-auto min-h-svh max-w-7xl px-5 pt-6 pb-16">
        <p className="text-niebla mb-3">Hola, {usuario.nombres}</p>
        {children}
      </main>
      <Marquesina />
    </>
  );
}
