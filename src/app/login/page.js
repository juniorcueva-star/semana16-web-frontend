import Image from 'next/image';
import Link from 'next/link';
import FormLogin from './FormLogin';
import { SITIO } from '@/lib/sitio';
import portada from '../../../public/portada.jpg';

export const metadata = { title: 'Ingresar', robots: { index: false } };

// Solo se aceptan destinos internos conocidos (evita redirecciones a otros sitios).
const DESTINOS = ['/mi-cancha', '/panel', '/panel/alumno', '/panel/reservar', '/panel/reservas', '/admin'];

export default async function PaginaLogin({ searchParams }) {
  const { destino, expirada } = await searchParams;

  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-5 py-10 lg:justify-items-start lg:px-[8vw]">
      <Image
        src={portada}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="(max-width: 1023px) 300vw, 100vw"
        className="object-cover object-[68%_center]"
      />
      <div className="bg-noche/45 absolute inset-0" />

      <div className="border-oro/25 bg-noche/70 relative w-full max-w-sm rounded-3xl border p-7 shadow-2xl backdrop-blur-xl sm:p-9">
        <p className="etiqueta">{SITIO.nombre}</p>
        <h1 className="mt-2 text-4xl">Bienvenido</h1>
        <p className="text-niebla mt-2 text-sm">Escribe tu correo y tu contraseña.</p>
        <FormLogin
          destino={DESTINOS.includes(destino) ? destino : null}
          expirada={Boolean(expirada)}
        />
        <Link href="/registro" className="boton boton-linea mt-3 w-full">
          Soy alumno nuevo
        </Link>
        <Link
          href="/"
          className="text-niebla hover:text-oro mt-4 flex min-h-11 items-center justify-center text-sm"
        >
          ← Volver a las canchas
        </Link>
      </div>
    </main>
  );
}
